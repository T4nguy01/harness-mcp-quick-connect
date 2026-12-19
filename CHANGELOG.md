# Changelog

## 1.1.0 - 2026-12-19
### Security
- Local servers pinned: `server-filesystem@2.5.0`, `server-memory@2.2.4`, `mcp-server-fetch==2026.11.11`.
- Filesystem folder resolved with `realpath`; `/`, `/var/lib`, `/etc`, `/proc`, `/sys`, `/dev`, `/boot` and any hidden folder refused; strict character list.
- Server name must start with a letter or digit. The key is always the one of the catalogue.
- `maxxing` calls no longer raise on timeout or when the command is missing.
### Changed
- The page reports when connection states cannot be read, offers Retry, closes the form with Escape, and keeps keyboard focus.
- Language fallback (`fr-FR` uses `fr`). Logo lookups safe against prototype keys.
- Unit tests (`test_api.py`).

## 1.0.0 - 2026-12-16
- First release: 13 services, search, categories, English and French.
