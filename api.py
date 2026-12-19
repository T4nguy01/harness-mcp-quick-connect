"""MCP quick connect: a catalogue of MCP services and a one-click connection.

Nothing is written in a file by this extension: a server is added with `maxxing mcp add`. A secret is never read nor
written: a service that needs a key gets the header `Name: Bearer ${KEY_NAME}`, which Claude Code expands from
Settings -> Keys at each start. This file only checks that the key exists (yes/no).
"""
import re
import os
import subprocess

# id = server name in Claude Code. auth: none | oauth | key. Descriptions: en / fr.
SERVICES = [
    {"id": "github", "label": "GitHub", "cat": "dev", "auth": "key", "url": "https://api.githubcopilot.com/mcp/",
     "key": {"name": "GITHUB_TOKEN", "header": "Authorization", "prefix": "Bearer "},
     "en": "Repositories, issues and pull requests.", "fr": "Dépôts, tickets et pull requests."},
    {"id": "context7", "label": "Context7", "cat": "dev", "auth": "none", "url": "https://mcp.context7.com/mcp",
     "en": "Up-to-date documentation of libraries.", "fr": "Documentation à jour des bibliothèques."},
    {"id": "sentry", "label": "Sentry", "cat": "dev", "auth": "oauth", "url": "https://mcp.sentry.dev/mcp",
     "en": "Errors and performance of your apps.", "fr": "Erreurs et performances de vos applications."},
    {"id": "linear", "label": "Linear", "cat": "work", "auth": "oauth", "url": "https://mcp.linear.app/mcp",
     "en": "Issues and projects of your team.", "fr": "Tickets et projets de votre équipe."},
    {"id": "notion", "label": "Notion", "cat": "work", "auth": "oauth", "url": "https://mcp.notion.com/mcp",
     "en": "Pages and databases of your workspace.", "fr": "Pages et bases de votre espace."},
    {"id": "figma", "label": "Figma", "cat": "docs", "auth": "oauth", "url": "https://mcp.figma.com/mcp",
     "en": "Designs and components.", "fr": "Maquettes et composants."},
    {"id": "cloudflare-docs", "label": "Cloudflare docs", "cat": "docs", "auth": "none",
     "url": "https://docs.mcp.cloudflare.com/mcp",
     "en": "Search the Cloudflare documentation.", "fr": "Recherche dans la documentation Cloudflare."},
    {"id": "supabase", "label": "Supabase", "cat": "data", "auth": "oauth", "url": "https://mcp.supabase.com/mcp",
     "en": "Databases, tables and migrations.", "fr": "Bases, tables et migrations."},
    {"id": "stripe", "label": "Stripe", "cat": "data", "auth": "oauth", "url": "https://mcp.stripe.com",
     "en": "Payments, customers and invoices.", "fr": "Paiements, clients et factures."},
    {"id": "huggingface", "label": "Hugging Face", "cat": "data", "auth": "none", "url": "https://huggingface.co/mcp",
     "en": "Models, datasets and papers.", "fr": "Modèles, jeux de données et articles."},
    {"id": "filesystem", "label": "Filesystem", "cat": "local", "auth": "none", "folder": True,
     "command": "npx -y @modelcontextprotocol/server-filesystem@2.5.0 {folder}",
     "en": "Read and write files in one folder.", "fr": "Lire et écrire des fichiers dans un dossier."},
    {"id": "fetch", "label": "Fetch", "cat": "local", "auth": "none", "command": "uvx mcp-server-fetch==2026.11.11",
     "en": "Read a web page as text.", "fr": "Lire une page web en texte."},
    {"id": "memory", "label": "Memory", "cat": "local", "auth": "none",
     "command": "npx -y @modelcontextprotocol/server-memory@2.2.4",
     "en": "A small knowledge graph kept between sessions.", "fr": "Un petit graphe de connaissances gardé entre les sessions."},
]
BY_ID = {s["id"]: s for s in SERVICES}
NAME = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$")
FOLDER = re.compile(r"^/[A-Za-z0-9_./-]*$")
FORBIDDEN = ("/", "/var/lib/claude-maxxing")


def _maxxing(*args):
    r = subprocess.run(["maxxing", "mcp", *args], capture_output=True, text=True, timeout=28)
    return r.returncode, (r.stdout + r.stderr).strip()


def _installed():
    code, out = _maxxing("list")
    res = {}
    for line in out.splitlines() if code == 0 else []:
        p = line.split()
        if len(p) >= 3:
            res[p[0]] = p[2]  # name -> state
    return res


def _has_key(ctx, name):
    try:
        return bool(ctx["secret"](name))
    except Exception:
        return False


def handle(ctx, method, path, query, body):
    if path == "installed" and method == "GET":   # slow (about 10 s on a Raspberry Pi): asked after the catalogue
        return {"installed": _installed()}
    if path == "services" and method == "GET":
        out = []
        for s in SERVICES:
            d = {k: v for k, v in s.items() if k not in ("url", "command")}
            d["keyReady"] = _has_key(ctx, s["key"]["name"]) if s.get("key") else None
            out.append(d)
        return {"services": out}
    if path == "connect" and method == "POST":
        b = body if isinstance(body, dict) else {}
        s = BY_ID.get(str(b.get("id", "")))
        if not s:
            return 404, {"error": "unknown_service", "message": "Unknown service"}
        name = str(b.get("name") or s["id"])
        if not NAME.match(name):
            return 400, {"error": "bad_name", "message": "Name: starts with a letter or digit, then letters, digits, - _ ."}
        args = [name]
        if s.get("command"):
            cmd = s["command"]
            if s.get("folder"):
                folder = str(b.get("folder", "")).strip()
                if not FOLDER.match(folder) or folder.startswith("/-"):
                    return 400, {"error": "bad_folder", "message": "Give an absolute folder path (letters, digits, - _ . /)"}
                real = os.path.realpath(folder)
                if not os.path.isdir(real) or real in FORBIDDEN or real.startswith("/var/lib/claude-maxxing/") \
                        or not FOLDER.match(real):
                    return 400, {"error": "bad_folder", "message": "This folder is not allowed or does not exist"}
                folder = real
                cmd = cmd.replace("{folder}", folder)
            args += ["--command", cmd]
        else:
            args.append(s["url"])
            if s.get("key"):
                key = s["key"]["name"]  # only the key of the catalogue, never one typed by the caller
                if not _has_key(ctx, key):
                    return 400, {"error": "no_key", "message": f"Add the key {key} in Settings -> Keys first"}
                # the reference, never the value: expanded at each start
                args += ["--header", f"{s['key']['header']}: {s['key']['prefix']}${{{key}}}"]
        code, out = _maxxing("add", *args)
        if code != 0:
            return 400, {"error": "add_failed", "message": out[-300:] or "maxxing mcp add failed"}
        return {"ok": True, "name": name, "auth": s["auth"]}
    return 404, {"error": "not_found", "message": f"{method} {path}"}
