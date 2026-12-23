"""Tests of the validation rules of api.py. Run: python3 -I -B -m unittest -v (stdlib only, no `maxxing` call)."""
import os
import tempfile
import unittest
from unittest import mock

import api

CTX = {"secret": lambda n: "x" if n == "GITHUB_TOKEN" else ""}


def post(ctx=CTX, **body):
    with mock.patch.object(api, "_maxxing", return_value=(0, "")) as m:
        return api.handle(ctx, "POST", "connect", {}, body), m


def status(reply):
    return reply[0] if isinstance(reply, tuple) else 200


class Catalogue(unittest.TestCase):
    def test_ids_are_unique_and_valid_names(self):
        ids = [s["id"] for s in api.SERVICES]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertTrue(all(api.NAME.fullmatch(i) for i in ids))

    def test_url_xor_command(self):
        for s in api.SERVICES:
            self.assertNotEqual(bool(s.get("url")), bool(s.get("command")), s["id"])

    def test_local_commands_are_pinned(self):
        for s in api.SERVICES:
            if s.get("command"):
                self.assertRegex(s["command"], r"@\d|==\d", s["id"])

    def test_services_hide_url_and_command(self):
        for s in api.handle(CTX, "GET", "services", {}, None)["services"]:
            self.assertNotIn("url", s)
            self.assertNotIn("command", s)


class Connect(unittest.TestCase):
    def test_body_must_be_an_object(self):
        self.assertEqual(status(api.handle(CTX, "POST", "connect", {}, "x")), 400)

    def test_unknown_service(self):
        self.assertEqual(status(post(id="nope")[0]), 404)
        self.assertEqual(status(post(id=["fetch"])[0]), 404)

    def test_bad_names(self):
        for n in ("-x", "a b", "a;b", "x" * 65, "a\n", 5, ["a"]):
            self.assertEqual(status(post(id="fetch", name=n)[0]), 400, repr(n))

    def test_good_name_reaches_maxxing(self):
        reply, m = post(id="fetch", name="my-fetch")
        self.assertEqual(reply["ok"], True)
        self.assertEqual(m.call_args.args[:2], ("add", "my-fetch"))

    def test_key_is_a_reference_never_the_value(self):
        reply, m = post(id="github", name="gh", key="EVIL")
        args = m.call_args.args
        self.assertTrue(any("${GITHUB_TOKEN}" in a for a in args))
        self.assertFalse(any("EVIL" in a or a == "x" for a in args))

    def test_missing_key(self):
        reply, m = post(ctx={"secret": lambda n: ""}, id="github")
        self.assertEqual(reply[1]["error"], "no_key")
        m.assert_not_called()

    def test_add_failure_is_reported(self):
        with mock.patch.object(api, "_maxxing", return_value=(1, "boom")):
            reply = api.handle(CTX, "POST", "connect", {}, {"id": "fetch"})
        self.assertEqual(reply[0], 400)


class Folder(unittest.TestCase):
    def test_refused(self):
        for f in ("rel", "/a b", "/x;y", "/", "/etc", "/var/lib", "/var/lib/x", "/proc", "/nonexistent-dir", "/tmp/.hidden", "", None, 3):
            self.assertIsNone(api._safe_folder(f), repr(f))

    def test_hidden_folder_refused(self):
        with tempfile.TemporaryDirectory() as d:
            os.mkdir(os.path.join(d, ".h"))
            self.assertIsNone(api._safe_folder(os.path.join(d, ".h")))

    def test_symlink_to_forbidden_is_resolved_and_refused(self):
        with tempfile.TemporaryDirectory() as d:
            link = os.path.join(d, "l")
            os.symlink("/etc", link)
            self.assertIsNone(api._safe_folder(link))

    def test_accepted_is_realpath(self):
        with tempfile.TemporaryDirectory() as d:
            real = os.path.realpath(d)
            if api.FOLDER.fullmatch(real):
                self.assertEqual(api._safe_folder(d + "/"), real)

    def test_inner_newline_refused(self):
        self.assertIsNone(api._safe_folder("/tmp\n/x"))

    def test_parent_of_forbidden_refused(self):
        # /var contains /var/lib (Keys vault): a folder that contains a forbidden one is refused too
        for f in ("/var", "/var/", "/opt", "/opt/", "/usr/../var"):
            self.assertIsNone(api._safe_folder(f), repr(f))

    def test_forbidden_tree_itself_and_below_refused(self):
        for f in ("/opt/claude-maxxing", "/opt/claude-maxxing/web", "/var/lib/claude-maxxing/tools"):
            self.assertIsNone(api._safe_folder(f), repr(f))

    def test_symlink_to_parent_of_forbidden_refused(self):
        with tempfile.TemporaryDirectory() as d:
            link = os.path.join(d, "v")
            os.symlink("/var", link)
            self.assertIsNone(api._safe_folder(link))

    def test_ordinary_folder_accepted(self):
        # /var/tmp is not /var/lib: a name that only shares a prefix with a forbidden tree is allowed
        for f in ("/var/tmp", "/root/maxxing"):
            if os.path.isdir(f):
                self.assertEqual(api._safe_folder(f), os.path.realpath(f), f)

    def test_sensitive_folders_refused(self):
        # /usr, the Claude settings and the SSH keys of the service account; /root contains them, so it is refused
        for f in ("/usr", "/usr/share", "/usr/local/bin", "/root", "/root/",
                  "/root/.claude", "/root/.claude/skills", "/root/.claude-harness", "/root/.ssh"):
            self.assertIsNone(api._safe_folder(f), repr(f))


class Robustness(unittest.TestCase):
    def test_timeout_does_not_raise(self):
        import subprocess
        with mock.patch.object(api.subprocess, "run", side_effect=subprocess.TimeoutExpired("maxxing", 1)):
            self.assertEqual(api._maxxing("list")[0], 124)

    def test_missing_binary_does_not_raise(self):
        with mock.patch.object(api.subprocess, "run", side_effect=FileNotFoundError()):
            self.assertEqual(api._maxxing("list")[0], 127)

    def test_list_parsing_ignores_noise(self):
        out = "Name State\ngithub  http  connected\n\nWARNING: x\nt stdio unknown every session"
        with mock.patch.object(api, "_maxxing", return_value=(0, out)):
            r = api._installed()
        self.assertEqual(r["installed"].get("github"), "connected")
        self.assertIsNone(r["error"])

    def test_list_failure_is_visible(self):
        with mock.patch.object(api, "_maxxing", return_value=(1, "down")):
            self.assertEqual(api._installed()["error"], "down")


if __name__ == "__main__":
    unittest.main()
