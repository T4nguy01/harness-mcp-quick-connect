# Changelog

## 1.1.0 - 2026-12-19
### Security
- Local servers pinned: `server-filesystem@2.5.0`, `server-memory@2.2.4`, `mcp-server-fetch==2026.11.11`.
- Filesystem folder resolved with `realpath`; `/`, `/var/lib`, `/etc`, `/proc`, `/sys`, `/dev`, `/boot`, `/usr`, `/opt/claude-maxxing`, `/root/.claude`, `/root/.claude-harness`, `/root/.ssh` and any hidden folder refused, and so is any folder that contains one of them (e.g. `/var`, `/root`); strict character list.
- Server name must start with a letter or digit. The key is always the one of the catalogue.
- `maxxing` calls no longer raise on timeout or when the command is missing.
### Changed
- The page reports when connection states cannot be read, offers Retry, closes the form with Escape, and keeps keyboard focus.
- Language fallback (`fr-FR` uses `fr`). Logo lookups safe against prototype keys.
- Unit tests (`test_api.py`).
- Form: name and folder checked in the page with the same rules as the server, with a message under the field; the button shows progress; cards expose `aria-expanded`.
- Fixed page shell (search, filters, live regions built once): focus, typed text and form values survive late answers; the form is a real `<form>` (Enter submits, Escape closes); the button stays focusable while busy; success shows at once (the slow list is refreshed in the background); a name already connected is flagged; loading skeleton, result count, clear-filters button, clearer error card; missing key named in the message; failed logo links are not asked again; no `Object.hasOwn` (older Safari); French typography.
- Search redraws only the results, so focus and text composition are kept; the status message is scrolled into view after a connection.

## 1.0.0 - 2026-12-16
- First release: 13 services, search, categories, English and French.
