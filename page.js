// MCP quick connect: page of the extension. Data comes from api.py; nothing is built from text with innerHTML.
// Logos: selfh.st/icons (CC BY 4.0) by a jsDelivr link pinned to one commit; no referrer; fallback = app icon.
const CDN = "https://cdn.jsdelivr.net/gh/selfhst/icons@0932d7275c8f/svg/";
const IMG = { github: ["github", "github-light"], linear: ["linear", "linear-light"],
  notion: ["notion", "notion-light"], figma: ["figma"], "cloudflare-docs": ["cloudflare"], supabase: ["supabase"],
  stripe: ["stripe"] };
// Hugging Face: Simple Icons (CC0), in the text colour.
const MONO = { huggingface:
  "M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-." +
  "444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.45" +
  "8.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s" +
  ".31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082" +
  " 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.17" +
  "8-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657" +
  "-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.0" +
  "56.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.2" +
  "57-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 " +
  "0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487" +
  " 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.48" +
  "7 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.1" +
  "2-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.9" +
  "6 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 1" +
  "1.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.3" +
  "05.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.04" +
  "4.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.1" +
  "1.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1" +
  " 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216" +
  ".087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 " +
  "0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105." +
  "212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 1" +
  "0.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.8" +
  "58-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089" +
  "-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1." +
  "23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.56" +
  "7 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568" +
  " 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.7" +
  "38s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 " +
  "2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3" +
  ".49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 " +
  "1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064" +
  "-1.29.33-4.568 1.028-5.713-.624" };
// Same rules as api.py (the server checks again).
const NAME_OK = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/, FOLDER_OK = /^\/[A-Za-z0-9_.\/-]*$/;
const FALLBACK = { sentry: "bug", github: "git-branch", context7: "book-open", filesystem: "folder-open", fetch: "download", memory: "brain" };
const T = {
  en: { title: "MCP quick connect", sub: "Connect a service to Claude in two clicks. A key is never typed here: it is read from Settings -> Keys.",
    search: "Search a service", all: "All", dev: "Code", work: "Work", docs: "Docs", data: "Data", local: "On this server",
    none: "Open", oauth: "Sign-in", key: "Key", added: "Connected", connect: "Connect",
    cancel: "Cancel", name: "Server name", folder: "Folder (absolute path)",
    keyMissing: "This key is not in Settings -> Keys yet. Add it there, then come back.", keys: "Open Settings -> Keys",
    done: "Added. Open a new session to use it.", oauthNote: "On first use, Claude Code asks you to sign in in your browser.",
    loading: "Loading...", connecting: "Connecting...", badName: "Letters, digits, - _ . only; start with a letter or digit.", badFolder: "Absolute path required: letters, digits, - _ . / only.", retry: "Retry", statesUnknown: "Connection states could not be read.", empty: "No service matches.", err: "Failed" },
  fr: { title: "Connexion rapide MCP", sub: "Branchez un service à Claude en deux clics. Une clé n'est jamais saisie ici : elle est lue dans Réglages -> Clés.",
    search: "Chercher un service", all: "Tous", dev: "Code", work: "Travail", docs: "Docs", data: "Données", local: "Sur ce serveur",
    none: "Libre", oauth: "Connexion", key: "Clé", added: "Connecté", connect: "Connecter",
    cancel: "Annuler", name: "Nom du serveur", folder: "Dossier (chemin absolu)",
    keyMissing: "Cette clé n'est pas encore dans Réglages -> Clés. Ajoutez-la, puis revenez.", keys: "Ouvrir Réglages -> Clés",
    done: "Ajouté. Ouvrez une nouvelle session pour l'utiliser.", oauthNote: "Au premier usage, Claude Code vous demande de vous connecter dans le navigateur.",
    loading: "Chargement...", connecting: "Connexion...", badName: "Lettres, chiffres, - _ . seulement ; commencer par une lettre ou un chiffre.", badFolder: "Chemin absolu requis : lettres, chiffres, - _ . / seulement.", retry: "Réessayer", statesUnknown: "Les états de connexion n'ont pas pu être lus.", empty: "Aucun service ne correspond.", err: "Échec" },
};

const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v; else if (k === "style") e.style.cssText = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter((x) => x != null && x !== false));
  return e;
};

export function mount(el, ctx) {
  const lang = String(ctx.lang || "en").split("-")[0];
  const L = { ...T.en, ...T[lang] };
  const desc = (s) => s[lang] || s.en;
  const dark = ctx.theme === "dark";
  const st = { services: [], loading: true, installed: {}, cat: "all", q: "", open: null, busy: false, msg: null, invalid: null, installedError: false, failed: false };
  const box = h("div", { id: "mqc-list" });
  let dead = false, focusDialog = false, scrollMsg = false;   // set on unmount: late answers must not draw

  const logo = (s) => {
    const m = Object.hasOwn(IMG, s.id) ? IMG[s.id] : null;
    const fb = () => ctx.icon(Object.hasOwn(FALLBACK, s.id) ? FALLBACK[s.id] : "plug");
    const box = h("span", { style: "display:inline-flex;width:28px;height:28px;align-items:center;justify-content:center;flex:none" });
    if (Object.hasOwn(MONO, s.id)) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "currentColor"); svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "width:24px;height:24px"; p.setAttribute("d", MONO[s.id]); svg.append(p); box.append(svg); return box;
    }
    if (!m) { const i = fb(); i.style.cssText = "width:22px;height:22px"; box.append(i); return box; }
    const img = h("img", { src: `${CDN}${(dark && m[1]) || m[0]}.svg`, alt: "", loading: "lazy", referrerpolicy: "no-referrer", style: "width:26px;height:26px" });
    img.addEventListener("error", () => { const i = fb(); i.style.cssText = "width:22px;height:22px"; img.replaceWith(i); });
    box.append(img);
    return box;
  };

  const root = h("div", { class: "ui-page", style: "max-width:1000px" });
  el.replaceChildren(root);

  async function load() {
    if (!st.services.length) {
      try { st.services = (await ctx.api("services")).services; st.failed = false; } catch (e) { st.failed = true; }
      st.loading = false; if (dead) return; render();
    }
    await loadInstalled();
  }

  // Connection states: slow (about 10 s on a Raspberry Pi), so asked after the catalogue is drawn.
  async function loadInstalled() {
    try {
      const r = await ctx.api("installed");
      st.installed = r.installed || {}; st.installedError = !!r.error;
    } catch (e) { st.installedError = true; }
    if (!dead) render();
  }

  // POST connect {id, name, folder?}. The key is never sent: the server uses the one of the catalogue.
  async function connect(s, form) {
    if (st.busy) return;
    st.busy = true; st.msg = null; render();
    try {
      const body = { id: s.id, name: form.name };
      if (s.folder) body.folder = form.folder;
      await ctx.api("connect", { method: "POST", body });
      st.msg = { text: `${s.label}: ${L.done}${s.auth === "oauth" ? " " + L.oauthNote : ""}` };
      st.open = null; scrollMsg = true;
      await loadInstalled();
    } catch (e) {
      st.msg = { bad: true, text: (e && e.message) || L.err };
    }
    st.busy = false; if (!dead) render();
  }

  function closeDialog() {
    const id = st.open; st.open = null; st.invalid = null; render();
    const card = root.querySelector(`[data-id="${id}"]`); if (card) card.focus();
  }

  function dialog(s) {
    const f = { name: s.id, folder: "" };
    const field = (label, key, hint, ph) => {
      const bad = st.invalid === key;
      return h("label", { style: "display:grid;gap:4px" }, h("span", { class: "ui-muted" }, label),
        h("input", { class: "ui-input", name: key, value: f[key], required: "", maxlength: "256", autocomplete: "off", spellcheck: "false",
          placeholder: ph, "aria-invalid": bad ? "true" : null, "aria-describedby": bad ? `mqc-err-${key}` : null,
          oninput: (e) => { f[key] = e.target.value; } }),
        bad && h("span", { id: `mqc-err-${key}`, role: "alert", style: "color:var(--danger,#c0392b)" }, hint));
    };
    const noKey = s.key && s.keyReady === false;
    return h("div", { class: "ui-card", role: "group", "aria-label": s.label, id: "mqc-dialog",
      style: "margin:12px 0;padding:16px;display:grid;gap:12px;max-width:520px", onkeydown: (e) => { if (e.key === "Escape") closeDialog(); } },
      h("div", { style: "display:flex;gap:10px;align-items:center" }, logo(s), h("strong", {}, s.label)),
      h("p", { class: "ui-muted", style: "margin:0" }, desc(s)),
      field(L.name, "name", L.badName),
      s.folder && field(L.folder, "folder", L.badFolder, "/srv/data"),
      s.auth === "oauth" && h("p", { class: "ui-muted", style: "margin:0" }, L.oauthNote),
      noKey && h("p", { style: "margin:0;color:var(--danger,#c0392b)", role: "alert" }, L.keyMissing),
      h("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" },
        h("button", { class: "ui-btn", disabled: st.busy ? "" : null, "aria-busy": st.busy ? "true" : null, onclick: () => {
          f.name = f.name.trim(); f.folder = f.folder.trim();
          st.invalid = !NAME_OK.test(f.name) ? "name" : s.folder && !FOLDER_OK.test(f.folder) ? "folder" : null;
          if (st.invalid) { focusDialog = true; render(); return; }
          connect(s, f); } }, st.busy ? L.connecting : L.connect),
        h("button", { class: "ui-btn ui-secondary", onclick: closeDialog }, L.cancel),
        noKey && h("button", { class: "ui-btn ui-outline", onclick: () => ctx.navigate("/settings") }, L.keys)));
  }

  // Created once: a redraw (states arriving late) must not take the focus from a user who is typing.
  const search = h("input", { class: "ui-input", type: "search", "aria-label": L.search, placeholder: L.search, value: st.q, style: "flex:1;min-width:180px",
      oninput: (e) => { st.q = e.target.value; fillList(); } });

  // Results area only: typing in the search box must not rebuild the box itself.
  function fillList() {
    const q = st.q.trim().toLowerCase();
    const list = st.services.filter((s) => (st.cat === "all" || s.cat === st.cat) &&
      (!q || `${s.label} ${desc(s)}`.toLowerCase().includes(q)));
    const grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:12px" },
      list.map((s) => h("button", { class: "ui-card", "data-id": s.id, "aria-expanded": String(st.open === s.id), "aria-controls": "mqc-dialog", style: "text-align:left;padding:14px;display:grid;gap:8px;cursor:pointer;font:inherit;color:inherit",
        onclick: () => { st.open = s.id; st.msg = null; focusDialog = true; render(); } },
        h("span", { style: "display:flex;gap:10px;align-items:center" }, logo(s), h("strong", {}, s.label),
          h("span", { class: "ui-badge", style: "margin-left:auto" }, st.installed[s.id] ? L.added : L[s.auth])),
        h("span", { class: "ui-muted" }, desc(s)))));
    const node = st.failed ? h("p", {}, L.err, " ", h("button", { class: "ui-btn ui-secondary ui-sm", onclick: () => { st.loading = true; load(); render(); } }, L.retry))
      : list.length ? grid : h("p", { class: "ui-muted" }, st.loading ? L.loading : L.empty);
    box.replaceChildren(node);
  }

  function render() {
    const cats = ["all", "dev", "work", "docs", "data", "local"];
    const open = st.services.find((s) => s.id === st.open);
    root.replaceChildren(...[
      h("h1", { class: "ui-h1" }, L.title), h("p", { class: "ui-muted" }, L.sub),
      h("p", { role: st.msg && st.msg.bad ? "alert" : "status", "aria-live": "polite", style: `margin:8px 0;${st.msg && st.msg.bad ? "color:var(--danger,#c0392b)" : ""}` },
        st.msg ? st.msg.text : null),
      st.installedError && h("p", { class: "ui-muted", style: "margin:0" }, L.statesUnknown),
      h("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap;margin:12px 0" }, search,
        cats.map((c) => h("button", { class: "ui-btn ui-secondary ui-sm", "aria-pressed": String(st.cat === c), style: st.cat === c ? "font-weight:700;outline:2px solid currentColor" : "",
          onclick: () => { st.cat = c; render(); } }, L[c]))),
      open && dialog(open),
      box].filter(Boolean));
    fillList();
    if (scrollMsg) { scrollMsg = false; const m = root.querySelector("[aria-live]"); if (m) m.scrollIntoView({ block: "nearest" }); }
    if (open) {   // a form opened far down a phone page must be seen and typed in
      const dlg = root.querySelector("#mqc-dialog"), first = dlg && dlg.querySelector("input");
      if (dlg) dlg.scrollIntoView({ block: "nearest" });
      const bad = dlg && dlg.querySelector("[aria-invalid]");
      if (focusDialog && (bad || first)) (bad || first).focus();
      focusDialog = false;
    }
  }

  render();
  load();
  return () => { dead = true; };
}
