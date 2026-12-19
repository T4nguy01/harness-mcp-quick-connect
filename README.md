# MCP quick connect

![MCP quick connect](assets/banner.webp)

A page for Harness Maxxing: pick a service (GitHub, Notion, Linear, Sentry, Figma, Supabase, Stripe, Context7, Hugging Face, local servers...), press **Connect**, and it is added to Claude Code as an MCP server.

![The page in Harness Maxxing](assets/page.webp)

- 13 services, search, categories, English and French.
- A key is **never typed here**. For GitHub the page checks that `GITHUB_TOKEN` exists in **Settings -> Keys** and registers the header `Authorization: Bearer ${GITHUB_TOKEN}`. Claude Code expands it at each start.
- Services with a sign-in (Linear, Notion, Sentry...) ask you to sign in in your browser on first use.

## Services

| Need a sign-in | Key from Settings -> Keys | No account |
|---|---|---|
| Linear, Notion, Sentry, Figma, Supabase, Stripe | GitHub | Context7, Cloudflare docs, Hugging Face, Filesystem, Fetch, Memory |

## What it runs and sends

- Server side (`api.py`): runs `maxxing mcp list` and `maxxing mcp add`. Nothing else, no network call, no file written.
- Browser side: the logos are loaded from the jsDelivr CDN (`selfh.st/icons`, pinned to one commit, no referrer sent). If they do not load, an app icon is shown. Hugging Face uses an inline Simple Icons path.
- Changes an outside configuration only when you press **Connect**.

## Install

Copy this folder to `<workspace>/extensions/mcp-quick-connect/`, then **Settings -> Pages -> Rescan**.

## Remove

Delete the folder and Rescan. Servers already added stay: remove them with `maxxing mcp remove <name>` or in Settings -> MCP.

## Credits and licences

Code: MIT (see LICENSE). Logos: [selfh.st/icons](https://github.com/selfhst/icons) (CC BY 4.0) and [Simple Icons](https://simpleicons.org) (CC0). The marks belong to their owners. The catalogue addresses are kept by hand: if one changes, open an issue.

## Security notes

- The local servers (Filesystem, Fetch, Memory) are pinned to one version (`server-filesystem@2.5.0`, `server-memory@2.2.4`, `mcp-server-fetch==2026.11.11`). They are downloaded with `npx` or `uvx` and **run as the user of the Harness server (root on a standard install) at the start of each session**. Read what you connect.
- Filesystem: the folder is resolved with `realpath`; `/` and everything under `/var/lib` (where Harness keeps its data) are refused; only letters, digits, `- _ . /` are allowed.
- The server name starts with a letter or digit. The key is always the one of the catalogue and cannot be typed.

