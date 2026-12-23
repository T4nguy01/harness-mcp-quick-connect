"""MCP quick connect: a catalogue of MCP services and a one-click connection.

Nothing is written in a file by this extension: a server is added with `maxxing mcp add`. A secret is never read nor
written: a service that needs a key gets the header `Name: Bearer ${KEY_NAME}`, which Claude Code expands from
Settings -> Keys at each start. This file only checks that the key exists (yes/no).
"""
import os
import re
import subprocess
from typing import Any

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
BY_ID = {svc["id"]: svc for svc in SERVICES}

NAME = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,63}")   # server name: no leading "-", so never read as an option
FOLDER = re.compile(r"/[A-Za-z0-9_./-]*")               # strict: the folder goes into one --command string
# Filesystem folders that are never offered to a model (checked after realpath). Hidden folders are refused too.
FORBIDDEN_EXACT = ("/",)
FORBIDDEN_TREES = ("/var/lib", "/etc", "/proc", "/sys", "/dev", "/boot", "/opt/claude-maxxing", "/usr",
                   "/root/.claude", "/root/.claude-harness", "/root/.ssh")   # Claude settings and SSH keys of the service account
# A folder is refused when it is inside one of these, when it IS one, or when it CONTAINS one (e.g. /var holds /var/lib).
TIMEOUT = 25        # seconds; the worker limit is 30
MAX_ERROR = 300     # characters of `maxxing` output given back to the page



def _error(status: int, code: str, message: str) -> tuple:
    return status, {"error": code, "message": message}


def _maxxing(*args: str) -> tuple[int, str]:
    """Run `maxxing mcp <args>`: (exit code, output). Never raises: a timeout is code 124."""
    try:
        r = subprocess.run(["maxxing", "mcp", *args], capture_output=True, text=True, timeout=TIMEOUT)
    except subprocess.TimeoutExpired:
        return 124, "maxxing mcp timed out"
    except OSError as e:
        return 127, f"maxxing is not available: {type(e).__name__}"
    return r.returncode, (r.stdout + r.stderr).strip()


def _installed() -> dict[str, Any]:
    """Servers known to Claude Code: {"installed": {name: state}, "error": None or text}."""
    code, out = _maxxing("list")
    servers: dict[str, str] = {}
    if code == 0:
        for line in out.splitlines():
            cols = line.split()
            if len(cols) >= 3 and NAME.fullmatch(cols[0]):
                servers[cols[0]] = cols[2]   # name -> state
    return {"installed": servers, "error": None if code == 0 else out[-MAX_ERROR:]}


def _has_key(ctx: dict, name: str) -> bool:
    """True when the key exists in Settings -> Keys. The value is never kept."""
    try:
        return bool(ctx["secret"](name))
    except (KeyError, TypeError, RuntimeError):
        return False


def _safe_folder(raw: Any) -> str | None:
    """Resolved absolute folder, or None when it is malformed, missing or forbidden."""
    if not isinstance(raw, str) or not FOLDER.fullmatch(raw.strip()):
        return None
    real = os.path.realpath(raw.strip())
    if not FOLDER.fullmatch(real) or not os.path.isdir(real) or real in FORBIDDEN_EXACT:
        return None
    if any(real == t or real.startswith(t + "/") or t.startswith(real + "/") for t in FORBIDDEN_TREES):
        return None
    if any(p.startswith(".") for p in real.split("/")):
        return None
    return real


def _connect_args(ctx: dict, svc: dict, name: str, data: dict) -> list[str] | tuple:
    """Arguments of `maxxing mcp add`, or an error reply."""
    args = [name]
    if svc.get("command"):
        cmd = svc["command"]
        if svc.get("folder"):
            folder = _safe_folder(data.get("folder"))
            if folder is None:
                return _error(400, "bad_folder", "Give an existing absolute folder (letters, digits, - _ . /), "
                              "not a system folder")
            cmd = cmd.replace("{folder}", folder)
        return args + ["--command", cmd]
    args.append(svc["url"])
    if svc.get("key"):
        key = svc["key"]["name"]   # only the key of the catalogue, never one typed by the caller
        if not _has_key(ctx, key):
            return _error(400, "no_key", f"Add the key {key} in Settings -> Keys first")
        # the reference, never the value: expanded at each start
        args += ["--header", f"{svc['key']['header']}: {svc['key']['prefix']}${{{key}}}"]
    return args


def handle(ctx: dict, method: str, path: str, query: dict, body: Any) -> Any:
    """Extension API: GET services, GET installed, POST connect."""
    if path == "installed" and method == "GET":   # slow (about 10 s on a Raspberry Pi): asked after the catalogue
        return _installed()
    if path == "services" and method == "GET":
        out = []
        for svc in SERVICES:
            item = {k: v for k, v in svc.items() if k not in ("url", "command")}
            item["keyReady"] = _has_key(ctx, svc["key"]["name"]) if svc.get("key") else None
            out.append(item)
        return {"services": out}
    if path == "connect" and method == "POST":
        if not isinstance(body, dict):
            return _error(400, "bad_body", "Expected a JSON object")
        svc = BY_ID.get(body.get("id")) if isinstance(body.get("id"), str) else None
        if svc is None:
            return _error(404, "unknown_service", "Unknown service")
        name = body.get("name") or svc["id"]
        if not isinstance(name, str) or not NAME.fullmatch(name):
            return _error(400, "bad_name", "Name: starts with a letter or digit, then letters, digits, - _ .")
        args = _connect_args(ctx, svc, name, body)
        if isinstance(args, tuple):
            return args
        code, out = _maxxing("add", *args)
        if code != 0:
            return _error(400, "add_failed", out[-MAX_ERROR:] or "maxxing mcp add failed")
        return {"ok": True, "name": name, "auth": svc["auth"]}
    return _error(404, "not_found", f"{method} {path}")
