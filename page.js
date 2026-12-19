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
const FAILED = new Set();   // logo links that failed once: not asked again at each redraw
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const FALLBACK = { sentry: "bug", github: "git-branch", context7: "book-open", filesystem: "folder-open", fetch: "download", memory: "brain" };
const T = {
  en: { title: "MCP quick connect", sub: "Connect a service to Claude in two clicks. A key is never typed here: it is read from Settings › Keys.",
    search: "Search a service", all: "All", dev: "Code", work: "Work", docs: "Docs", data: "Data", local: "On this server",
    none: "Open", oauth: "Sign-in", key: "Key", added: "Connected", connect: "Connect",
    cancel: "Cancel", name: "Server name", folder: "Folder (absolute path)",
    keyMissing: (n) => `The key ${n} is not in Settings › Keys yet. Add it there, then come back.`, results: "services", used: "This name is already used by a connected server. Pick another name.", clear: "Clear filters", failTitle: "Catalogue unavailable", failHelp: "Check that the server answers, then retry.", keys: "Open keys",
    done: "Added. Open a new session to use it.", oauthNote: "On first use, Claude Code asks you to sign in in your browser.",
    loading: "Loading…", connecting: "Connecting…", badName: "Letters, digits, - _ . only; start with a letter or digit.", badFolder: "Absolute path required: letters, digits, - _ . / only.", retry: "Retry", statesUnknown: "Connection states could not be read.", empty: "No service matches.", err: "Failed" },
  fr: { title: "Connexion rapide MCP", sub: "Branchez un service à Claude en deux clics. Une clé n'est jamais saisie ici : elle est lue dans Réglages › Clés.",
    search: "Chercher un service", all: "Tous", dev: "Code", work: "Travail", docs: "Docs", data: "Données", local: "Sur ce serveur",
    none: "Libre", oauth: "Connexion", key: "Clé", added: "Connecté", connect: "Connecter",
    cancel: "Annuler", name: "Nom du serveur", folder: "Dossier (chemin absolu)",
    keyMissing: (n) => `La clé ${n} n'est pas encore dans Réglages › Clés. Ajoutez-la, puis revenez.`, results: "services", used: "Ce nom est déjà utilisé par un serveur connecté. Choisissez-en un autre.", clear: "Effacer les filtres", failTitle: "Catalogue indisponible", failHelp: "Vérifiez que le serveur répond, puis réessayez.", keys: "Ouvrir les clés",
    done: "Ajouté. Ouvrez une nouvelle session pour l'utiliser.", oauthNote: "Au premier usage, Claude Code vous demande de vous connecter dans le navigateur.",
    loading: "Chargement…", connecting: "Connexion…", badName: "Lettres, chiffres, - _ . seulement ; commencer par une lettre ou un chiffre.", badFolder: "Chemin absolu requis : lettres, chiffres, - _ . / seulement.", retry: "Réessayer", statesUnknown: "Les états de connexion n'ont pas pu être lus.", empty: "Aucun service ne correspond.", err: "Échec" },
};

const GRID = "display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:12px";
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
  const isDark = () => ctx.theme === "dark";   // read at each logo: the theme can change while the page is open
  const st = { services: [], loading: true, installed: {}, cat: "all", q: "", open: null, form: null, busy: false, msg: null,
    invalid: null, failed: false, installedError: false };
  let dead = false, focusDialog = false, scrollMsg = false, loadingNow = false, dlgKey = "", dlgBtn = null;   // dead: set on unmount, late answers must not draw
  const CATS = ["all", "dev", "work", "docs", "data", "local"];
  const iconStyle = "width:22px;height:22px";

  const logo = (s) => {
    const m = has(IMG, s.id) ? IMG[s.id] : null;
    const fb = () => { const i = ctx.icon(has(FALLBACK, s.id) ? FALLBACK[s.id] : "plug"); i.style.cssText = iconStyle; i.setAttribute("aria-hidden", "true"); return i; };
    const box = h("span", { style: "display:inline-flex;width:28px;height:28px;align-items:center;justify-content:center;flex:none" });
    if (has(MONO, s.id)) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "currentColor"); svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "width:24px;height:24px"; p.setAttribute("d", MONO[s.id]); svg.append(p); box.append(svg); return box;
    }
    const url = m && `${CDN}${(isDark() && m[1]) || m[0]}.svg`;
    if (!m || FAILED.has(url)) { box.append(fb()); return box; }
    const img = h("img", { src: url, alt: "", loading: "lazy", referrerpolicy: "no-referrer", style: "width:26px;height:26px" });
    img.addEventListener("error", () => { FAILED.add(url); img.replaceWith(fb()); });
    box.append(img);
    return box;
  };

  // Fixed shell, built once: a redraw never destroys the search box, the filters or the live regions, so keyboard focus,
  // typed text and screen-reader announcements survive late answers from the server.
  const root = h("div", { class: "ui-page", style: "max-width:1000px" });
  const status = h("p", { role: "status", "aria-live": "polite", hidden: "", style: "margin:8px 0" });
  const alertBox = h("p", { role: "alert", hidden: "", style: "margin:8px 0;color:var(--danger,#c0392b)" });
  const states = h("p", { class: "ui-muted", hidden: "", style: "margin:0" });
  const count = h("p", { class: "ui-muted", role: "status", style: "margin:0 0 8px" });
  const dlgBox = h("div");
  const box = h("div", { id: "mqc-list" });
  const search = h("input", { class: "ui-input", type: "search", "aria-label": L.search, placeholder: L.search, value: st.q, style: "flex:1 1 220px",
    oninput: (e) => { st.q = e.target.value; fillList(); } });
  const catBtns = CATS.map((c) => h("button", { type: "button", "data-cat": c, style: "min-height:28px",
    onclick: () => { st.cat = c; syncCats(); fillList(); } }, L[c]));
  const syncCats = () => catBtns.forEach((b) => {
    const on = b.dataset.cat === st.cat;
    b.className = "ui-btn ui-sm" + (on ? "" : " ui-secondary"); b.setAttribute("aria-pressed", String(on));
  });
  root.append(h("h1", { class: "ui-h1" }, L.title), h("p", { class: "ui-muted" }, L.sub), status, alertBox, states,
    h("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap;margin:12px 0" }, search,
      h("div", { role: "group", "aria-label": L.title, class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, ...catBtns)),
    count, dlgBox, box);
  el.replaceChildren(root);

  const show = (node, text) => { node.textContent = text || ""; node.hidden = !text; };

  async function load() {
    if (loadingNow) return;
    loadingNow = true;
    try {
      if (!st.services.length) {
        try { st.services = (await ctx.api("services")).services; st.failed = false; } catch (e) { st.failed = true; }
        st.loading = false; if (dead) return; render();
        if (st.failed) return;
      }
      await loadInstalled();
    } finally { loadingNow = false; }
  }

  // Connection states: slow (about 10 s on a Raspberry Pi), so asked after the catalogue is drawn.
  async function loadInstalled() {
    try {
      const r = await ctx.api("installed");
      st.installed = r.installed || {}; st.installedError = !!r.error;
    } catch (e) { st.installedError = true; }
    if (!dead) render();
  }

  function syncBusy() {
    if (!dlgBtn) return;
    dlgBtn.textContent = st.busy ? L.connecting : L.connect;
    dlgBtn.setAttribute("aria-disabled", st.busy ? "true" : "false");
  }

  // POST connect {id, name, folder?}. The key is never sent: the server uses the one of the catalogue.
  async function connect(s, form) {
    if (st.busy) return;
    st.busy = true; st.msg = null; syncBusy(); renderMsg();
    try {
      const body = { id: s.id, name: form.name };
      if (s.folder) body.folder = form.folder;
      await ctx.api("connect", { method: "POST", body });
      if (dead) return;
      st.installed = { ...st.installed, [form.name]: "connected" };   // shown at once; the slow list confirms it below
      st.msg = { text: `${s.label}: ${L.done}${s.auth === "oauth" ? " " + L.oauthNote : ""}` };
      scrollMsg = true;
      if (st.open === s.id) closeDialog(); else render();
      loadInstalled();
    } catch (e) {
      if (dead) return;
      st.msg = { bad: true, text: (e && e.message) || L.err }; scrollMsg = true; renderMsg();
    }
    st.busy = false; syncBusy();
  }

  function openCard(s) {
    st.open = s.id; st.form = { name: s.id, folder: "" }; st.msg = null; st.invalid = null; focusDialog = true; render();
  }

  function closeDialog() {
    const id = st.open; st.open = null; st.form = null; st.invalid = null; render();
    const card = id && root.querySelector(`[data-id="${id}"]`); if (card && !scrollMsg) card.focus();
  }

  function dialog(s) {
    const f = st.form, noKey = !!(s.key && s.keyReady === false);
    const used = h("span", { class: "ui-muted", role: "status", hidden: "" });
    const checkUsed = () => show(used, has(st.installed, f.name.trim()) ? L.used : "");
    const field = (label, key, hint, ph) => {
      const bad = st.invalid === key;
      return h("label", { style: "display:grid;gap:4px" }, h("span", { class: "ui-muted" }, label),
        h("input", { class: "ui-input", name: key, value: f[key], required: "", maxlength: "256", autocomplete: "off", spellcheck: "false",
          placeholder: ph, "aria-invalid": bad ? "true" : null, "aria-describedby": bad ? `mqc-err-${key}` : null,
          oninput: (e) => { f[key] = e.target.value; if (key === "name") checkUsed(); } }),
        bad && h("span", { id: `mqc-err-${key}`, role: "alert", style: "color:var(--danger,#c0392b)" }, hint),
        key === "name" && used);
    };
    const submit = () => {
      if (st.busy || noKey) return;
      f.name = f.name.trim(); f.folder = f.folder.trim();
      st.invalid = !NAME_OK.test(f.name) ? "name" : s.folder && !FOLDER_OK.test(f.folder) ? "folder" : null;
      if (st.invalid) { focusDialog = true; render(); return; }
      connect(s, f);
    };
    dlgBtn = h("button", { type: "submit", class: "ui-btn", "aria-disabled": noKey ? "true" : "false" }, L.connect);
    const node = h("form", { class: "ui-card", id: "mqc-dialog", novalidate: "", "aria-label": s.label,
      style: "margin:12px 0;padding:16px;display:grid;gap:12px;max-width:520px",
      onkeydown: (e) => { if (e.key === "Escape") closeDialog(); }, onsubmit: (e) => { e.preventDefault(); submit(); } },
      h("div", { style: "display:flex;gap:10px;align-items:center" }, logo(s), h("strong", {}, s.label)),
      h("p", { class: "ui-muted", style: "margin:0" }, desc(s)),
      field(L.name, "name", L.badName),
      s.folder && field(L.folder, "folder", L.badFolder, "/srv/data"),
      s.auth === "oauth" && h("p", { class: "ui-muted", style: "margin:0" }, L.oauthNote),
      noKey && h("p", { style: "margin:0;color:var(--danger,#c0392b)", role: "alert" }, L.keyMissing(s.key.name)),
      h("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, dlgBtn,
        h("button", { type: "button", class: "ui-btn ui-secondary", onclick: closeDialog }, L.cancel),
        noKey && h("button", { type: "button", class: "ui-btn ui-outline", onclick: () => ctx.navigate("/settings") }, L.keys)));
    checkUsed(); syncBusy();
    return node;
  }

  function skeleton() {
    const bar = (w) => h("span", { style: `display:block;height:12px;width:${w};border-radius:6px;background:currentColor;opacity:.12` });
    return h("div", { "aria-hidden": "true", style: GRID },
      Array.from({ length: 6 }, () => h("div", { class: "ui-card", style: "padding:14px;display:grid;gap:10px" }, bar("55%"), bar("90%"), bar("70%"))));
  }

  // Results area only: typing in the search box must not rebuild anything else.
  function fillList() {
    const q = st.q.trim().toLowerCase();
    const list = st.services.filter((s) => (st.cat === "all" || s.cat === st.cat) &&
      (!q || `${s.label} ${desc(s)}`.toLowerCase().includes(q)));
    box.setAttribute("aria-busy", String(st.loading));
    let node;
    if (st.failed) {
      node = h("div", { class: "ui-card", role: "alert", style: "padding:16px;display:grid;gap:8px;max-width:520px" },
        h("strong", {}, L.failTitle), h("span", { class: "ui-muted" }, L.failHelp),
        h("div", {}, h("button", { type: "button", class: "ui-btn ui-secondary ui-sm", style: "min-height:28px", onclick: () => {
          st.failed = false; st.loading = true; fillList(); load(); } }, L.retry)));
    } else if (st.loading) node = skeleton();
    else if (!list.length) {
      node = h("div", {}, h("p", { class: "ui-muted" }, L.empty),
        (q || st.cat !== "all") && h("button", { type: "button", class: "ui-btn ui-secondary ui-sm", style: "min-height:28px", onclick: () => {
          st.q = ""; st.cat = "all"; search.value = ""; syncCats(); fillList(); } }, L.clear));
    } else {
      node = h("div", { style: GRID }, list.map((s) => h("button", { type: "button", class: "ui-card", "data-id": s.id, "aria-expanded": String(st.open === s.id),
        "aria-controls": st.open === s.id ? "mqc-dialog" : null, style: "text-align:left;padding:14px;display:grid;gap:8px;cursor:pointer;font:inherit;color:inherit",
        onclick: () => openCard(s) },
        h("span", { style: "display:flex;gap:10px;align-items:center" }, logo(s), h("strong", {}, s.label),
          h("span", { class: "ui-badge", style: "margin-left:auto" }, st.installed[s.id] ? L.added : L[s.auth])),
        h("span", { class: "ui-muted" }, desc(s)))));
    }
    box.replaceChildren(node);
    count.textContent = !st.loading && !st.failed && list.length ? `${list.length} ${list.length === 1 ? L.results.replace(/s$/, "") : L.results}` : "";
  }

  function renderMsg() {
    show(status, st.msg && !st.msg.bad ? st.msg.text : "");
    show(alertBox, st.msg && st.msg.bad ? st.msg.text : "");
    show(states, st.installedError ? L.statesUnknown : "");
  }

  function render() {
    renderMsg();
    const s = st.services.find((x) => x.id === st.open);
    // The form is rebuilt only when it opens, closes or shows another error: a late answer must not erase what is typed.
    const key = s ? `${s.id}|${st.invalid}` : "";
    if (key !== dlgKey) { dlgKey = key; dlgBox.replaceChildren(...(s ? [dialog(s)] : [])); if (!s) dlgBtn = null; }
    fillList();
    if (scrollMsg) { scrollMsg = false; const m = st.msg && st.msg.bad ? alertBox : status; m.scrollIntoView({ block: "nearest" }); }
    if (s) {   // a form opened far down a phone page must be seen and typed in
      const dlg = dlgBox.firstChild, first = dlg && dlg.querySelector("input");
      const bad = dlg && dlg.querySelector("[aria-invalid]");
      if (focusDialog) { dlg.scrollIntoView({ block: "nearest" }); (bad || first).focus(); }
      focusDialog = false;
    }
  }

  syncCats();
  render();
  load();
  return () => { dead = true; };
}
