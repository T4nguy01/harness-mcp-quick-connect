# MCP quick connect

![MCP quick connect](assets/banner.webp)

A page for Harness Maxxing: pick a service (GitHub, Notion, Linear, Sentry, Figma, Supabase, Stripe, Context7, Hugging Face, local servers...), press **Connect**, and it is added to Claude Code as an MCP server.

![Preview of the page](assets/page.webp)

- 13 services, search, categories, English and French.
- A key is **never typed here**. For GitHub the page checks that `GITHUB_TOKEN` exists in **Settings -> Keys** and registers the header `Authorization: Bearer ${GITHUB_TOKEN}`. Claude Code expands it at each start.
- Services with a sign-in (Linear, Notion, Sentry...) ask you to sign in in your browser on first use.

## Services

- **Sign-in in the browser** (first use): Linear, Notion, Sentry, Figma, Supabase, Stripe.
- **Key from Settings -> Keys**: GitHub (`GITHUB_TOKEN`).
- **Open** (no account needed for public use; private Hugging Face content needs a token): Context7, Cloudflare docs, Hugging Face.
- **Local, on this server**: Filesystem, Fetch, Memory.

## Requirements

Harness Maxxing with the `maxxing` command; `npx` (Node) for Filesystem and Memory; `uvx` for Fetch. Reading the connection states takes about 10 s on a Raspberry Pi: the catalogue is shown first.

## What it runs and sends

- Server side (`api.py`): runs `maxxing mcp list` and `maxxing mcp add`. Nothing else, no network call, no file written.
- Browser side: the logos are loaded from the jsDelivr CDN (`selfh.st/icons`, pinned to one commit, no referrer sent). If they do not load, an app icon is shown. Hugging Face uses an inline Simple Icons path.
- Changes an outside configuration only when you press **Connect**.

## Install

Copy this folder to `<workspace>/extensions/mcp-quick-connect/`, then **Settings -> Pages -> Rescan**.

## Remove

Delete the folder and Rescan. Servers already added stay: remove them with `maxxing mcp remove <name>` or in Settings -> MCP.

## Credits and licences

Code: MIT (see LICENSE). Logos: [selfh.st/icons](https://github.com/selfhst/icons) by the selfh.st contributors, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), loaded unmodified from jsDelivr (commit `0932d7275c8f`). Hugging Face: [Simple Icons](https://simpleicons.org), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), path inlined in `page.js`. The marks belong to their owners. The catalogue addresses are kept by hand: if one changes, open an issue.

## Security notes

- The local servers (Filesystem, Fetch, Memory) are pinned to one version (`server-filesystem@2.5.0`, `server-memory@2.2.4`, `mcp-server-fetch==2026.11.11`). They are downloaded with `npx` or `uvx` and **run as the user of the Harness server (root on a standard install) at the start of each session**. Read what you connect.
- Filesystem: the folder is resolved with `realpath`; `/` and the trees `/var/lib` (where Harness keeps its data), `/etc`, `/proc`, `/sys`, `/dev`, `/boot`, `/usr`, `/opt/claude-maxxing`, `/root/.claude`, `/root/.claude-harness` and `/root/.ssh` are refused, as is any folder that contains one of them (`/var`, `/opt`, `/root`), and any hidden folder (name starting with a dot). Work folders below `/root`, such as `/root/maxxing`, are allowed: choose a narrow one; only letters, digits, `- _ . /` are allowed.
- The server name starts with a letter or digit. The key is always the one of the catalogue and cannot be typed.

## Contributing

Issues and pull requests are welcome. To add a service: add an entry to `SERVICES` in `api.py` (id, label, cat, auth, url or command, en, fr) and a logo mapping in `page.js`. Pin the version of every local command. Run the tests with `python3 -I -B -m unittest` in this folder.
