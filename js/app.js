/* Mahnoor's Desktop: a tiny window manager. Content lives in config.js */
(() => {
  const S = window.SITE;
  const fill = (str = "") =>
    str.replace(/\{(\w+)\}/g, (m, k) => (S[k] !== undefined ? S[k] : m));
  const $ = (sel, el = document) => el.querySelector(sel);
  const isTouch = matchMedia("(hover: none)").matches;
  const isMobile = () => innerWidth <= 760;

  /* ---------------- icons ---------------- */
  const ICON = {
    folder: `<svg viewBox="0 0 64 52"><defs><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#3a9cf2"/></linearGradient><linearGradient id="ff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3d6ff"/><stop offset="1" stop-color="#5db2fb"/></linearGradient></defs><path d="M2 8a4 4 0 0 1 4-4h16l5 5h31a4 4 0 0 1 4 4v33a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="url(#fb)"/><path d="M2 16a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="url(#ff)"/></svg>`,
    folderSmall: `<svg viewBox="0 0 16 16"><path d="M1 3.5A1.5 1.5 0 0 1 2.5 2H6l1.5 1.5h6A1.5 1.5 0 0 1 15 5v7.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 12.5z" fill="#4aa8ff"/></svg>`,
    mailSmall: `<svg viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="10" rx="2" fill="#4aa8ff"/><path d="M1.8 4.2L8 9l6.2-4.8" stroke="#fff" stroke-width="1.3" fill="none"/></svg>`,
    doc: `<svg viewBox="0 0 48 60"><path d="M4 2h28l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fdfdfd" stroke="#cfcfd4"/><path d="M32 2v10a2 2 0 0 0 2 2h10" fill="#e9e9ee" stroke="#cfcfd4"/><g stroke="#b9b9c2" stroke-width="2" stroke-linecap="round"><path d="M10 24h26M10 30h26M10 36h26M10 42h18"/></g></svg>`,
    docSmall: `<svg viewBox="0 0 16 16"><path d="M3 1h7l3 3v11H3z" fill="#f2f2f5"/><path d="M5 7h6M5 9.5h6M5 12h4" stroke="#9a9aa3" stroke-width="1"/></svg>`,
    pdf: `<svg viewBox="0 0 48 60"><path d="M4 2h28l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fdfdfd" stroke="#cfcfd4"/><path d="M32 2v10a2 2 0 0 0 2 2h10" fill="#e9e9ee" stroke="#cfcfd4"/><rect x="6" y="30" width="30" height="13" rx="2.5" fill="#e0372c"/><text x="21" y="40" text-anchor="middle" font-family="-apple-system,Helvetica,Arial" font-weight="800" font-size="9" fill="#fff">PDF</text></svg>`,
    image: `<svg viewBox="0 0 48 60"><path d="M4 2h28l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fdfdfd" stroke="#cfcfd4"/><rect x="8" y="22" width="32" height="24" rx="2" fill="#8fd0ff"/><circle cx="17" cy="29" r="3.5" fill="#ffd54a"/><path d="M8 46l11-12 7 7 5-5 9 10z" fill="#3fae5a"/></svg>`,
    mailApp: `<svg viewBox="0 0 64 64"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb4ff"/><stop offset="1" stop-color="#1a6ff2"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#mg)"/><rect x="12" y="19" width="40" height="27" rx="3" fill="#fff"/><path d="M13 21l19 14 19-14" fill="none" stroke="#a9c7ef" stroke-width="2.5"/></svg>`,
    finderApp: `<svg viewBox="0 0 64 64"><defs><linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc1ff"/><stop offset="1" stop-color="#1b7cf0"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#fa)"/><path d="M14 22a3 3 0 0 1 3-3h10l4 4h16a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#fff" opacity=".95"/><path d="M14 28h36" stroke="#9bd0ff" stroke-width="2"/></svg>`,
    notesApp: `<svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="14" fill="#fdfcf7"/><path d="M2 16a14 14 0 0 1 14-14h32a14 14 0 0 1 14 14v4H2z" fill="#ffd23f"/><g stroke="#d9d6cc" stroke-width="1.6"><path d="M10 30h44M10 38h44M10 46h44M10 54h44"/></g><g fill="#c9a42a"><circle cx="14" cy="20" r="1"/><circle cx="20" cy="20" r="1"/><circle cx="26" cy="20" r="1"/><circle cx="32" cy="20" r="1"/><circle cx="38" cy="20" r="1"/><circle cx="44" cy="20" r="1"/><circle cx="50" cy="20" r="1"/></g></svg>`,
    photosApp: `<svg viewBox="0 0 64 64"><defs><linearGradient id="pa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#ff6f91"/><stop offset="1" stop-color="#8e6bff"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="#fff"/><rect x="10" y="12" width="44" height="40" rx="6" fill="url(#pa)"/><circle cx="23" cy="24" r="5" fill="#fff6c2"/><path d="M10 46l14-14 10 10 7-6 13 12v0a6 6 0 0 1-6 4H16a6 6 0 0 1-6-6z" fill="#fff" opacity=".85"/></svg>`,
    github: `<svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="14" fill="#24292f"/><path transform="translate(14 14) scale(1.5)" fill="#fff" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>`,
    linkedin: `<svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="14" fill="#0a66c2"/><rect x="15" y="26" width="7" height="23" fill="#fff"/><circle cx="18.5" cy="18" r="4.2" fill="#fff"/><path d="M28 26h6.6v3.2c1-1.8 3.3-3.7 6.9-3.7 7 0 8.5 4.4 8.5 10.4V49h-7V37.6c0-2.7-.1-6.1-3.8-6.1s-4.3 2.9-4.3 5.9V49H28z" fill="#fff"/></svg>`,
    x: `<svg viewBox="0 0 8 8"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="#4d0000" stroke-width="1.2"/></svg>`,
    minus: `<svg viewBox="0 0 8 8"><path d="M1.2 4h5.6" stroke="#5a3a00" stroke-width="1.3"/></svg>`,
    plus: `<svg viewBox="0 0 8 8"><path d="M1.5 1.5h3.2v1.6H3.1v1.6H1.5zM6.5 6.5H3.3V4.9h1.6V3.3h1.6z" fill="#004d00"/></svg>`
  };
  const catFallback =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#f4e3cf"/><path d="M22 30l14 12a30 30 0 0 1 28 0l14-12v32a28 28 0 0 1-56 0z" fill="#8a7663"/><circle cx="40" cy="58" r="4" fill="#222"/><circle cx="60" cy="58" r="4" fill="#222"/><path d="M47 67h6l-3 3z" fill="#e58a9b"/></svg>`
    );

  const iconFor = (item) =>
    item.type === "folder" ? ICON.folder :
    item.type === "pdf" ? ICON.pdf :
    item.type === "image" ? ICON.image :
    item.type === "mail" ? ICON.mailApp : ICON.doc;

  /* ---------------- window manager ---------------- */
  const layer = $("#windows");
  const open = new Map();
  let z = 100;
  let cascade = 0;

  function focus(win) {
    win.style.zIndex = ++z;
    document.querySelectorAll(".window").forEach((w) => w.classList.toggle("inactive", w !== win));
  }

  function createWindow({ id, title, titleIcon = "", theme = "dark", w = 640, h = 420, x, y, body, cls = "" }) {
    if (open.has(id)) {
      const ex = open.get(id);
      ex.classList.remove("minimized");
      focus(ex);
      return ex;
    }
    const win = document.createElement("section");
    win.className = `window ${theme} ${cls}`;
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", title);
    const vw = innerWidth, vh = innerHeight;
    w = Math.min(w, vw - 20);
    h = Math.min(h, vh - 130);
    if (x === undefined) { x = Math.max(10, (vw - w) / 2 - 60 + cascade * 26); }
    if (y === undefined) { y = Math.max(36, 70 + cascade * 26); }
    cascade = (cascade + 1) % 6;
    Object.assign(win.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
    win.innerHTML = `
      <div class="titlebar">
        <div class="traffic">
          <button class="t-close" aria-label="Close">${ICON.x}</button>
          <button class="t-min" aria-label="Minimize">${ICON.minus}</button>
          <button class="t-max" aria-label="Zoom">${ICON.plus}</button>
        </div>
        <div class="win-title">${titleIcon}<span>${title}</span></div>
      </div>
      <div class="win-body"></div>`;
    const bodyEl = $(".win-body", win);
    if (typeof body === "string") bodyEl.innerHTML = body; else bodyEl.appendChild(body);
    layer.appendChild(win);
    open.set(id, win);
    focus(win);

    $(".t-close", win).onclick = (e) => { e.stopPropagation(); closeWin(id); };
    $(".t-min", win).onclick = (e) => { e.stopPropagation(); win.classList.add("minimized"); };
    $(".t-max", win).onclick = (e) => { e.stopPropagation(); win.classList.toggle("maximized"); };
    $(".titlebar", win).ondblclick = () => win.classList.toggle("maximized");
    win.addEventListener("pointerdown", () => focus(win));
    makeDraggable(win, $(".titlebar", win));
    updateDock();
    return win;
  }

  function closeWin(id) {
    const win = open.get(id);
    if (!win) return;
    win.classList.add("closing");
    open.delete(id);
    setTimeout(() => { win.remove(); updateDock(); }, 160);
  }

  function makeDraggable(win, handle) {
    let sx, sy, ox, oy, dragging = false;
    handle.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".traffic") || win.classList.contains("maximized")) return;
      if (isMobile()) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const nx = ox + e.clientX - sx;
      const ny = Math.max(26, oy + e.clientY - sy);
      win.style.left = Math.min(innerWidth - 80, Math.max(-win.offsetWidth + 80, nx)) + "px";
      win.style.top = Math.min(innerHeight - 60, ny) + "px";
    });
    const stop = () => (dragging = false);
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  /* ---------------- windows ---------------- */
  function openAbout() {
    const paras = S.about.map((p) => `<p>${fill(p)}</p>`).join("");
    createWindow({
      id: "about", title: "", theme: "light", cls: "about-win",
      w: 486, h: 400, x: isMobile() ? 6 : 46, y: isMobile() ? 300 : 66,
      body: `<div class="about">
        <div class="about-head">
          <img class="avatar" src="${S.avatar}" alt="${S.name}'s cat" onerror="this.onerror=null;this.src='${catFallback}'">
          <div><h1>${S.name}</h1><p>${S.subtitle}</p></div>
        </div>
        <div class="about-text">${paras}</div>
      </div>`
    });
    autoHeight("about");
  }

  // Grow a window to fit its content (up to the screen)
  function autoHeight(id) {
    const win = open.get(id);
    if (!win) return;
    requestAnimationFrame(() => {
      const inner = $(".win-body", win).firstElementChild;
      const want = inner.scrollHeight + 40;
      win.style.height = Math.min(want, innerHeight - (isMobile() ? 380 : 130)) + "px";
    });
  }

  function openFinder(folderName) {
    const folder = S.folders.find((f) => f.name === folderName) || S.folders[0];
    const id = "finder";
    let win = open.get(id);
    if (!win) {
      const wrap = document.createElement("div");
      wrap.className = "finder";
      wrap.innerHTML = `
        <aside class="sidebar">
          <h4>Favourites</h4>
          ${S.folders.map((f) => `<button class="side-item" data-folder="${f.name}">${ICON.folderSmall}<span>${f.name}</span></button>`).join("")}
          <button class="side-item" data-open="resume">${ICON.docSmall}<span>Resume.pdf</span></button>
          <h4>Me</h4>
          <button class="side-item" data-open="email">${ICON.mailSmall}<span>Email</span></button>
        </aside>
        <div class="finder-main"><div class="finder-grid"></div><div class="statusbar"></div></div>`;
      win = createWindow({ id, title: folder.name, titleIcon: ICON.folderSmall, w: 720, h: 440, x: isMobile() ? 6 : 430, y: isMobile() ? 40 : 40, body: wrap });
      wrap.querySelectorAll(".side-item").forEach((b) => {
        b.onclick = () => {
          if (b.dataset.folder) renderFolder(b.dataset.folder);
          if (b.dataset.open === "resume") openResume();
          if (b.dataset.open === "email") openEmail();
        };
      });
    } else {
      win.classList.remove("minimized");
      focus(win);
    }
    renderFolder(folder.name);
  }

  function renderFolder(name) {
    const win = open.get("finder");
    const folder = S.folders.find((f) => f.name === name);
    if (!win || !folder) return;
    $(".win-title span", win).textContent = folder.name;
    win.querySelectorAll(".side-item").forEach((b) => b.classList.toggle("active", b.dataset.folder === name));
    const grid = $(".finder-grid", win);
    grid.innerHTML = "";
    folder.items.forEach((item) => {
      const el = document.createElement("div");
      el.className = "file";
      el.innerHTML = `<div class="icon">${iconFor(item)}</div><div class="label">${item.name}</div>`;
      bindOpen(el, () => openItem(item), grid);
      grid.appendChild(el);
    });
    $(".statusbar", win).textContent = `${folder.items.length} item${folder.items.length === 1 ? "" : "s"}`;
  }

  function openItem(item) {
    const id = "item:" + item.name;
    if (item.type === "link") return window.open(fill(item.href), "_blank", "noopener");
    if (item.type === "image") {
      return createWindow({
        id, title: item.name, titleIcon: ICON.docSmall, w: 520, h: 520,
        body: `<div class="imgview"><img src="${item.src}" alt="${item.name}" onerror="this.onerror=null;this.src='${catFallback}'"></div>`
      });
    }
    const title = item.name;
    const heading = item.name.replace(/\.txt$/, "");
    const link = item.link ? `<a class="open-link" href="${fill(item.link)}" target="_blank" rel="noopener">${fill(item.link)}</a>` : "";
    createWindow({
      id, title, titleIcon: ICON.docSmall, w: 560, h: 380,
      body: `<article class="textdoc"><h2>${heading}</h2>${fill(item.body)}${link}</article>`
    });
    autoHeight(id);
  }

  function openResume() {
    const src = S.resume;
    const win = createWindow({
      id: "resume", title: "Resume.pdf", titleIcon: ICON.docSmall, w: 760, h: 640,
      body: `<div class="pdfview">
        <div class="pdf-toolbar">
          <a href="${src}" target="_blank" rel="noopener">Open in new tab</a>
          <a class="primary" href="${src}" download>Download</a>
        </div>
        <iframe src="${src}#view=FitH" title="Resume"></iframe>
        <div class="pdf-fallback"><div>Your browser can't preview PDFs here.</div><a class="primary" href="${src}" target="_blank" rel="noopener" style="color:#fff;background:#2463d9;padding:8px 16px;border-radius:8px">Open Resume.pdf</a></div>
      </div>`
    });
    // Phones don't render PDFs inside iframes well, so show a button there instead
    if (isTouch || isMobile()) {
      $("iframe", win).style.display = "none";
      $(".pdf-fallback", win).style.display = "flex";
    }
  }

  function openEmail() {
    location.href = "mailto:" + S.email;
  }

  function openNotes() {
    createWindow({
      id: "notes", title: "Notes", theme: "notes", cls: "notes", w: 340, h: 300,
      x: isMobile() ? 6 : Math.max(20, innerWidth / 2 - 170), y: isMobile() ? 60 : 120,
      body: `<div class="notes-body"><h3>${S.notes.title}</h3>${S.notes.lines.map((l) => `<div>${l}</div>`).join("")}</div>`
    });
    autoHeight("notes");
  }

  /* ---------------- click / double-click helper ---------------- */
  function bindOpen(el, action, group) {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      (group || document).querySelectorAll(".selected").forEach((s) => s.classList.remove("selected"));
      el.classList.add("selected");
      if (isTouch) action(); // single tap opens on phones/tablets
    });
    el.addEventListener("dblclick", (e) => { e.stopPropagation(); if (!isTouch) action(); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") action(); });
    el.tabIndex = 0;
  }

  /* ---------------- desktop icons ---------------- */
  const iconsEl = $("#desktopIcons");
  // Left column: email + resume. Right column: folders (like the reference site)
  const columns = [
    [
      { name: "Email Me", type: "mail", action: openEmail },
      { name: "Resume.pdf", type: "pdf", action: openResume }
    ],
    S.folders.map((f) => ({ name: f.name, type: "folder", action: () => openFinder(f.name) }))
  ];
  columns.forEach((items) => {
    const col = document.createElement("div");
    col.className = "icon-col";
    items.forEach((it) => {
      const el = document.createElement("div");
      el.className = "desk-icon";
      el.innerHTML = `<div class="icon">${iconFor(it)}</div><div class="label">${it.name}</div>`;
      bindOpen(el, it.action, iconsEl);
      col.appendChild(el);
    });
    iconsEl.appendChild(col);
  });
  $("#desktop").addEventListener("click", () =>
    document.querySelectorAll(".selected").forEach((s) => s.classList.remove("selected"))
  );

  /* ---------------- dock ---------------- */
  const dock = $("#dock");
  const dockItems = [
    { key: "finder", name: "Finder", icon: ICON.finderApp, action: () => openFinder("Projects"), win: "finder" },
    { key: "notes", name: "Notes", icon: ICON.notesApp, action: openNotes, win: "notes" },
    { key: "photos", name: "Photos", icon: ICON.photosApp, action: () => openItem(S.folders.flatMap((f) => f.items).find((i) => i.type === "image")), win: "item:my-cat.jpg" },
    { key: "mail", name: "Mail", icon: ICON.mailApp, action: openEmail },
    { sep: true },
    { key: "github", name: "GitHub", icon: ICON.github, href: S.github },
    { key: "linkedin", name: "LinkedIn", icon: ICON.linkedin, href: S.linkedin }
  ];
  dockItems.forEach((d) => {
    if (d.sep) { const s = document.createElement("div"); s.className = "dock-sep"; dock.appendChild(s); return; }
    const el = document.createElement(d.href ? "a" : "button");
    el.className = "dock-item";
    el.dataset.key = d.key;
    el.setAttribute("aria-label", d.name);
    el.innerHTML = `${d.icon}<span class="tip">${d.name}</span>`;
    if (d.href) { el.href = d.href; el.target = "_blank"; el.rel = "noopener"; }
    else el.onclick = () => {
      el.classList.remove("bounce"); void el.offsetWidth; el.classList.add("bounce");
      d.action();
    };
    dock.appendChild(el);
  });
  function updateDock() {
    dockItems.forEach((d) => {
      if (!d.win) return;
      const el = dock.querySelector(`[data-key="${d.key}"]`);
      el && el.classList.toggle("running", open.has(d.win));
    });
  }

  /* ---------------- menu bar ---------------- */
  $("#logoBtn").onclick = openAbout;
  $("#helpMenu").onclick = openAbout;
  $("#goMenu").onclick = () => openFinder("Projects");

  const clock = $("#clock");
  const tick = () => {
    const d = new Date();
    const day = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    clock.textContent = `${day}  ${time}`;
  };
  tick();
  setInterval(tick, 10_000);

  /* ---------------- start ---------------- */
  openAbout();
})();
