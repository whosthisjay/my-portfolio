/* ==========================================================================
   IntelliJ IDEA New UI Portfolio Engine — Jay Parmar
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const DEFAULT_TABS = [
    "PortfolioApplication.java",
    "README.md",
    "HsvpEAuctionPortal.java",
    "IdbiAuctionTenderPlatform.java",
    "ContactController.java"
  ];

  const state = {
    openTabs: [...DEFAULT_TABS],
    activeFile: "PortfolioApplication.java",
    activeLeftPanel: "project",
    activeRightPanel: null,
    bottomTab: "terminal",
    bottomExpanded: false,
    theme: localStorage.getItem("jp-theme") || "dark",
    mdViewMode: "preview", // "preview" | "code"
    activeLine: 1,
    terminalHistory: [],
    historyIndex: -1,
    terminalLogs: [
      { kind: "dim", text: "Jay Parmar Interactive Portfolio Shell — type 'help' to list commands." }
    ],
    runLogs: [],
    runRunning: false,
    searchOpen: false,
    searchScope: "all",
    searchIndex: 0,
    searchMatches: [],
    folderState: new Map()
  };

  /* DOM Cache */
  const el = {
    html: document.documentElement,
    leftSidebar: document.getElementById("leftSidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    sidebarTitle: document.getElementById("sidebarTitle"),
    sidebarContent: document.getElementById("sidebarContent"),
    rightSidebar: document.getElementById("rightSidebar"),
    rightSidebarTitle: document.getElementById("rightSidebarTitle"),
    rightSidebarContent: document.getElementById("rightSidebarContent"),
    tabsBar: document.getElementById("tabsBar"),
    tabsActions: document.getElementById("tabsActions"),
    breadcrumb: document.getElementById("editorBreadcrumb"),
    editorArea: document.getElementById("editorArea"),
    bottomPanel: document.getElementById("bottomPanel"),
    bottomContent: document.getElementById("bottomContent"),
    bottomResizeHandle: document.getElementById("bottomResizeHandle"),
    statusCursor: document.getElementById("statusCursor"),
    statusLang: document.getElementById("statusLang"),
    statusMessage: document.getElementById("statusMessage"),
    searchModal: document.getElementById("searchModal"),
    searchInput: document.getElementById("searchInput"),
    searchResults: document.getElementById("searchResults"),
    toastContainer: document.getElementById("toastContainer"),
    printResume: document.getElementById("printResume")
  };

  /* Escape HTML safely */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* File Icon Helper */
  function getFileIcon(iconType, text) {
    const map = {
      spring: "ico-spring",
      java: "ico-java",
      controller: "ico-controller",
      yaml: "ico-yaml",
      sql: "ico-sql",
      json: "ico-json",
      md: "ico-md",
      xml: "ico-xml",
      pdf: "ico-pdf"
    };
    const cls = map[iconType] || "ico-java";
    const glyph = text || "C";
    return `<span class="file-ico ${cls}" aria-hidden="true">${esc(glyph)}</span>`;
  }

  /* Toast Notification (IntelliJ Balloon) */
  function showToast(title, body, type = "info") {
    const node = document.createElement("div");
    node.className = `toast ${type}`;
    node.innerHTML = `<div class="toast-title">${esc(title)}</div>${body ? `<div class="toast-body">${esc(body)}</div>` : ""}`;
    el.toastContainer.appendChild(node);
    setTimeout(() => {
      node.style.opacity = "0";
      node.style.transform = "translateX(12px)";
      node.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => node.remove(), 220);
    }, 3200);
  }

  function setStatus(msg) {
    el.statusMessage.textContent = msg;
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Copied to clipboard", `${label}: ${text}`, "success"),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied to clipboard", `${label}: ${text}`, "success");
    } catch {
      showToast("Copy manually", text, "info");
    }
    ta.remove();
  }

  /* Theme */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    el.html.setAttribute("data-theme", state.theme);
    localStorage.setItem("jp-theme", state.theme);
    setStatus(`Theme: ${state.theme === "dark" ? "IntelliJ New UI Dark" : "IntelliJ Light"}`);
  }

  /* ==========================================================================
     Syntax Highlighting (Lightweight, zero-dependency, authentic IntelliJ)
     ========================================================================== */
  const JAVA_KEYWORDS = new Set([
    "package", "import", "public", "private", "protected", "class", "record",
    "interface", "final", "static", "void", "return", "new", "extends", "implements"
  ]);
  const SQL_KEYWORDS = new Set([
    "CREATE", "INDEX", "ON", "SELECT", "FROM", "INNER", "JOIN", "WHERE",
    "AND", "OR", "ORDER", "BY", "DESC", "ASC"
  ]);

  function highlightLine(line, lang, linkMap) {
    if (!line) return " ";

    if (lang === "Java 17") {
      const trimmed = line.trim();
      if (trimmed.startsWith("/**") || trimmed.startsWith("*") || trimmed.startsWith("*/")) {
        return `<span class="tok-javadoc">${esc(line)}</span>`;
      }
      if (trimmed.startsWith("//")) {
        return `<span class="tok-comment">${esc(line)}</span>`;
      }
      if (trimmed.startsWith("\"\"\"")) {
        return `<span class="tok-str">${esc(line)}</span>`;
      }

      // Single-pass tokenizer avoids corrupting injected HTML tags
      const re = /("(?:\\.|[^"\\])*")|(\/\/.*$)|(@[A-Za-z_][A-Za-z0-9_]*)|\b(\d+)\b|\b([A-Za-z_][A-Za-z0-9_.]*)\b/g;
      let out = "";
      let last = 0;
      let match;
      while ((match = re.exec(line)) !== null) {
        out += esc(line.slice(last, match.index));
        const [, str, comment, ann, num, word] = match;
        if (str) {
          const inner = str.slice(1, -1);
          if (linkMap && linkMap[inner]) {
            out += `<span class="tok-str">"<span class="tok-link" data-open-file="${esc(linkMap[inner])}">${esc(inner)}</span>"</span>`;
          } else {
            out += `<span class="tok-str">${esc(str)}</span>`;
          }
        } else if (comment) {
          out += `<span class="tok-comment">${esc(comment)}</span>`;
        } else if (ann) {
          out += `<span class="tok-ann">${esc(ann)}</span>`;
        } else if (num) {
          out += `<span class="tok-num">${esc(num)}</span>`;
        } else if (word) {
          const afterChar = line[re.lastIndex];
          if (JAVA_KEYWORDS.has(word)) {
            out += `<span class="tok-kw">${esc(word)}</span>`;
          } else if (linkMap && linkMap[word]) {
            out += `<span class="tok-link" data-open-file="${esc(linkMap[word])}">${esc(word)}</span>`;
          } else if (/^[A-Z][A-Z0-9_]{2,}$/.test(word)) {
            out += `<span class="tok-field">${esc(word)}</span>`;
          } else if (afterChar === "(" && !/^[A-Z]/.test(word)) {
            out += `<span class="tok-fn">${esc(word)}</span>`;
          } else {
            out += esc(word);
          }
        }
        last = re.lastIndex;
      }
      out += esc(line.slice(last));
      return out;
    }

    if (lang === "YAML") {
      if (line.trim().startsWith("#")) return `<span class="tok-comment">${esc(line)}</span>`;
      const m = line.match(/^(\s*-?\s*)([A-Za-z0-9_.-]+)(:)(\s*)(.*)$/);
      if (m) {
        const [, indent, key, colon, sp, val] = m;
        let renderedVal = esc(val);
        if (/^\d+$/.test(val.trim())) renderedVal = `<span class="tok-num">${esc(val)}</span>`;
        else if (val.includes("#")) {
          const idx = val.indexOf("#");
          renderedVal = `<span class="tok-str">${esc(val.slice(0, idx))}</span><span class="tok-comment">${esc(val.slice(idx))}</span>`;
        } else if (val.trim()) {
          renderedVal = `<span class="tok-str">${esc(val)}</span>`;
        }
        return `${esc(indent)}<span class="tok-key">${esc(key)}</span>${colon}${esc(sp)}${renderedVal}`;
      }
      return esc(line);
    }

    if (lang === "JSON") {
      const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null|\d+)\b/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        out += esc(line.slice(last, m.index));
        if (m[1]) {
          out += m[2]
            ? `<span class="tok-jkey">${esc(m[1])}</span>${esc(m[2])}`
            : `<span class="tok-str">${esc(m[1])}</span>`;
        } else if (m[3]) {
          out += `<span class="tok-num">${esc(m[3])}</span>`;
        }
        last = re.lastIndex;
      }
      out += esc(line.slice(last));
      return out;
    }

    if (lang === "SQL") {
      if (line.trim().startsWith("--")) return `<span class="tok-comment">${esc(line)}</span>`;
      const re = /('(?:[^']|'')*')|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        out += esc(line.slice(last, m.index));
        if (m[1]) out += `<span class="tok-str">${esc(m[1])}</span>`;
        else if (SQL_KEYWORDS.has(m[2].toUpperCase())) out += `<span class="tok-sql">${esc(m[2])}</span>`;
        else out += esc(m[2]);
        last = re.lastIndex;
      }
      out += esc(line.slice(last));
      return out;
    }

    if (lang === "XML") {
      return esc(line).replace(
        /(&lt;\/?[A-Za-z0-9:_-]+)(\s[^&]*?)?(\/?&gt;)/g,
        '<span class="tok-tag">$1</span><span class="tok-attr">$2</span><span class="tok-tag">$3</span>'
      );
    }

    if (lang === "Markdown") {
      if (/^#{1,3}\s/.test(line)) return `<span class="tok-kw">${esc(line)}</span>`;
      if (line.startsWith("- ")) return `<span class="tok-ann">- </span>${esc(line.slice(2))}`;
      if (line.startsWith("*")) return `<span class="tok-comment">${esc(line)}</span>`;
      return esc(line);
    }

    return esc(line);
  }

  /* ==========================================================================
     Left Sidebar Rendering (Project / Structure / Services / Git)
     ========================================================================== */
  function initFolderState(nodes, path = "") {
    for (const n of nodes) {
      if (n.type !== "file") {
        const key = `${path}/${n.name}`;
        if (!state.folderState.has(key)) state.folderState.set(key, Boolean(n.expanded));
        if (n.children) initFolderState(n.children, key);
      }
    }
  }
  initFolderState(DATA.fileTree);

  function renderTreeNodes(nodes, depth = 0, path = "") {
    let html = "";
    for (const n of nodes) {
      const key = `${path}/${n.name}`;
      const padLeft = 8 + depth * 14;
      if (n.type === "download") {
        html += `
          <a class="tree-row" style="padding-left:${padLeft + 14}px;text-decoration:none" href="${esc(n.href)}" download="${esc(n.name)}" title="Click to download ${esc(n.name)}">
            ${getFileIcon("pdf", "PDF")}
            <span class="tree-label">${esc(n.name)}</span>
          </a>`;
      } else if (n.type === "file") {
        const f = DATA.files[n.fileId];
        const selected = state.activeFile === n.fileId ? "selected" : "";
        html += `
          <div class="tree-row ${selected}" style="padding-left:${padLeft + 14}px" data-file-id="${esc(n.fileId)}">
            ${getFileIcon(f.icon, f.iconText)}
            <span class="tree-label">${esc(n.name)}</span>
          </div>`;
      } else {
        const isOpen = state.folderState.get(key);
        const icoClass = n.type === "root" ? "ico-root" : n.type === "pkg" ? "ico-pkg" : "ico-folder";
        const svg =
          n.type === "pkg"
            ? `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4.5L8 2l6 2.5v7L8 14l-6-2.5v-7z" stroke="currentColor" stroke-width="1.25"/><path d="M2 4.5L8 7l6-2.5M8 7v7" stroke="currentColor" stroke-width="1.1"/></svg>`
            : `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4.2c0-.66.54-1.2 1.2-1.2h2.8l1.3 1.4h5.5c.66 0 1.2.54 1.2 1.2v6.2c0 .66-.54 1.2-1.2 1.2H3.2c-.66 0-1.2-.54-1.2-1.2V4.2z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2"/></svg>`;
        html += `
          <div class="tree-row" style="padding-left:${padLeft}px" data-folder-key="${esc(key)}">
            <span class="tree-chevron ${isOpen ? "open" : ""}">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none"><path d="M6 3.5l5 4.5-5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="file-ico ${icoClass}">${svg}</span>
            <span class="tree-label">${esc(n.name)}</span>
            ${n.meta ? `<span class="tree-meta">${esc(n.meta)}</span>` : ""}
          </div>`;
        if (isOpen && n.children) {
          html += renderTreeNodes(n.children, depth + 1, key);
        }
      }
    }
    return html;
  }

  function renderLeftSidebar() {
    document.querySelectorAll("[data-left-panel]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.leftPanel === state.activeLeftPanel);
    });

    if (!state.activeLeftPanel) {
      el.leftSidebar.classList.add("collapsed");
      el.sidebarBackdrop.classList.remove("show");
      return;
    }

    el.leftSidebar.classList.remove("collapsed");
    if (window.innerWidth <= 820) el.sidebarBackdrop.classList.add("show");

    const titleMap = {
      project: "Project",
      structure: "Structure",
      services: "Services",
      git: "Git Timeline"
    };
    el.sidebarTitle.textContent = titleMap[state.activeLeftPanel] || "Project";

    if (state.activeLeftPanel === "project") {
      el.sidebarContent.innerHTML = renderTreeNodes(DATA.fileTree);
      el.sidebarContent.querySelectorAll("[data-folder-key]").forEach((row) => {
        row.addEventListener("click", () => {
          const k = row.dataset.folderKey;
          state.folderState.set(k, !state.folderState.get(k));
          renderLeftSidebar();
        });
      });
      el.sidebarContent.querySelectorAll("[data-file-id]").forEach((row) => {
        row.addEventListener("click", () => {
          openFile(row.dataset.fileId);
          if (window.innerWidth <= 820) closeMobileSidebar();
        });
      });
      return;
    }

    if (state.activeLeftPanel === "structure") {
      const file = DATA.files[state.activeFile];
      const items = file.structure || [];
      el.sidebarContent.innerHTML = `
        <div class="side-section-label">${esc(file.label)}</div>
        ${items
          .map(
            (s) => `
          <div class="structure-item" data-jump-line="${s.line}">
            <span class="struct-badge struct-${s.kind}">${s.kind.toUpperCase()}</span>
            <span class="mono" style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</span>
          </div>`
          )
          .join("")}
      `;
      el.sidebarContent.querySelectorAll("[data-jump-line]").forEach((item) => {
        item.addEventListener("click", () => {
          const ln = Number(item.dataset.jumpLine);
          state.activeLine = ln;
          el.statusCursor.textContent = `Ln ${ln}, Col 1`;
          const target = el.editorArea.querySelector(`[data-line="${ln}"]`);
          if (target) {
            el.editorArea.querySelectorAll(".code-line.active-line").forEach((r) => r.classList.remove("active-line"));
            target.classList.add("active-line");
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          if (window.innerWidth <= 820) closeMobileSidebar();
        });
      });
      return;
    }

    if (state.activeLeftPanel === "services") {
      el.sidebarContent.innerHTML = `
        <div class="side-section-label">Spring Boot Services</div>
        ${DATA.services
          .map(
            (svc) => `
          <div class="service-item" data-open-file="${esc(svc.file)}">
            <span class="svc-status svc-${svc.status}"></span>
            <div>
              <div class="svc-name">${esc(svc.name)}</div>
              <div class="svc-sub">${esc(svc.sub)}</div>
            </div>
          </div>`
          )
          .join("")}
      `;
      bindOpenFileLinks(el.sidebarContent);
      return;
    }

    if (state.activeLeftPanel === "git") {
      el.sidebarContent.innerHTML = `
        <div class="side-section-label">branch: main (career history)</div>
        ${DATA.gitLog
          .map(
            (g) => `
          <div class="git-entry ${g.kind}" data-open-file="${esc(g.file)}">
            <div class="git-msg">${esc(g.message)}</div>
            <div class="git-meta">${esc(g.hash)} · ${esc(g.meta)}</div>
          </div>`
          )
          .join("")}
      `;
      bindOpenFileLinks(el.sidebarContent);
    }
  }

  function closeMobileSidebar() {
    state.activeLeftPanel = null;
    renderLeftSidebar();
  }

  /* ==========================================================================
     Right Sidebar (Maven / Database / HTTP)
     ========================================================================== */
  function renderRightSidebar() {
    document.querySelectorAll("[data-right-panel]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.rightPanel === state.activeRightPanel);
    });
    if (!state.activeRightPanel) {
      el.rightSidebar.classList.add("collapsed");
      return;
    }
    el.rightSidebar.classList.remove("collapsed");
    if (state.activeRightPanel === "maven") {
      el.rightSidebarTitle.textContent = "Maven";
      el.rightSidebarContent.innerHTML = `
        <div class="side-section-label">Dependencies</div>
        ${DATA.mavenDeps
          .map(
            (d) => `
          <div class="maven-item" data-open-file="pom.xml">
            <span class="maven-name">${esc(d.name)}</span>
            <span class="maven-ver">${esc(d.ver)}</span>
          </div>`
          )
          .join("")}
      `;
    } else if (state.activeRightPanel === "database") {
      el.rightSidebarTitle.textContent = "Database";
      el.rightSidebarContent.innerHTML = `
        <div class="side-section-label">Data Stores &amp; Caching</div>
        ${DATA.databases
          .map(
            (d) => `
          <div class="service-item" data-open-file="${esc(d.file)}">
            <span class="svc-status svc-up"></span>
            <div>
              <div class="svc-name">${esc(d.name)}</div>
              <div class="svc-sub">${esc(d.sub)}</div>
            </div>
          </div>`
          )
          .join("")}
      `;
    } else if (state.activeRightPanel === "http") {
      el.rightSidebarTitle.textContent = "HTTP Client";
      el.rightSidebarContent.innerHTML = `
        <div class="side-section-label">Endpoints</div>
        <div class="service-item" data-open-file="ContactController.java">
          <span class="http-method" style="font-size:9.5px;padding:1px 5px">GET</span>
          <div>
            <div class="svc-name">/api/v1/contact</div>
            <div class="svc-sub">Get Jay's contact JSON</div>
          </div>
        </div>
        <div class="service-item" data-open-file="ContactController.java">
          <span class="http-method post" style="font-size:9.5px;padding:1px 5px">POST</span>
          <div>
            <div class="svc-name">/api/v1/contact/messages</div>
            <div class="svc-sub">Send a message</div>
          </div>
        </div>
      `;
    }
    bindOpenFileLinks(el.rightSidebarContent);
  }

  /* ==========================================================================
     Tabs, Breadcrumbs & Editor Rendering
     ========================================================================== */
  function openFile(fileId) {
    if (!DATA.files[fileId]) return;
    if (!state.openTabs.includes(fileId)) {
      state.openTabs.push(fileId);
    }
    state.activeFile = fileId;
    state.activeLine = 1;
    renderTabs();
    renderBreadcrumb();
    renderEditor();
    if (state.activeLeftPanel === "project" || state.activeLeftPanel === "structure") {
      renderLeftSidebar();
    }
    const f = DATA.files[fileId];
    el.statusLang.textContent = f.lang;
    el.statusCursor.textContent = "Ln 1, Col 1";
  }

  function closeTab(fileId) {
    const idx = state.openTabs.indexOf(fileId);
    if (idx === -1) return;
    state.openTabs.splice(idx, 1);
    if (state.openTabs.length === 0) {
      state.openTabs.push("PortfolioApplication.java");
    }
    if (state.activeFile === fileId) {
      state.activeFile = state.openTabs[Math.max(0, idx - 1)];
    }
    renderTabs();
    renderBreadcrumb();
    renderEditor();
    renderLeftSidebar();
  }

  function renderTabs() {
    el.tabsBar.innerHTML = state.openTabs
      .map((id) => {
        const f = DATA.files[id];
        const active = id === state.activeFile ? "active" : "";
        return `
          <div class="editor-tab ${active}" role="tab" aria-selected="${Boolean(active)}" data-tab-id="${esc(id)}">
            ${getFileIcon(f.icon, f.iconText)}
            <span>${esc(f.label)}</span>
            <button class="tab-close" data-close-tab="${esc(id)}" title="Close ${esc(f.label)}" aria-label="Close ${esc(f.label)}">×</button>
          </div>`;
      })
      .join("");

    el.tabsBar.querySelectorAll("[data-tab-id]").forEach((tab) => {
      tab.addEventListener("click", (e) => {
        if (e.target.closest("[data-close-tab]")) return;
        openFile(tab.dataset.tabId);
      });
    });
    el.tabsBar.querySelectorAll("[data-close-tab]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeTab(btn.dataset.closeTab);
      });
    });

    // Clear right-side tab actions so tabs never get squeezed/clipped
    el.tabsActions.innerHTML = "";
  }

  function renderBreadcrumb() {
    const f = DATA.files[state.activeFile];
    el.breadcrumb.innerHTML = f.breadcrumbs
      .map((part, i) => {
        const isLast = i === f.breadcrumbs.length - 1;
        return `${i > 0 ? '<span class="crumb-sep">›</span>' : ""}<span class="${isLast ? "crumb-current" : ""}">${esc(part)}</span>`;
      })
      .join("");
  }

  function buildCodeLinesHtml(file) {
    const lines = file.code.split("\n");
    let html = `<div class="code-scroll"><div class="code-wrapper">`;
    lines.forEach((rawLine, idx) => {
      const ln = idx + 1;
      if (file.vision && file.vision[ln]) {
        html += `<div class="code-vision-row"><span></span><div class="code-vision-items">`;
        file.vision[ln].forEach((v) => {
          if (v === "action:run") {
            html += `<span class="vision-pill" data-action="run" style="color:var(--accent-green-bright)">▶ Run</span>`;
          } else {
            html += `<span class="vision-pill">${esc(v)}</span>`;
          }
        });
        html += `</div></div>`;
      }
      const gType = file.gutterIcons && file.gutterIcons[ln];
      let gutter = "";
      if (gType === "run") {
        gutter = `<span class="gutter-icon gutter-run" data-action="run" title="Run PortfolioApplication.main()">▶</span>`;
      } else if (gType === "spring") {
        gutter = `<span class="gutter-icon gutter-spring" title="Spring Bean / Component">●</span>`;
      } else {
        gutter = `<span class="gutter-icon"></span>`;
      }
      const isActive = ln === state.activeLine ? "active-line" : "";
      html += `
        <div class="code-line ${isActive}" data-line="${ln}">
          <span class="ln">${ln}</span>
          ${gutter}
          <span class="code-text">${highlightLine(rawLine, file.lang, file.links)}</span>
        </div>`;
    });
    html += `</div></div>`;
    return html;
  }

  function buildOverviewHero() {
    const p = DATA.profile;
    return `
      <div class="hero-panel">
        <div class="hero-portrait-col">
          <div class="hero-portrait-wrap">
            <div class="hero-portrait-inner">
              <img src="${esc(p.avatar)}" alt="${esc(p.name)}" />
            </div>
          </div>
          <span class="hero-status-pill"><span class="pulse-dot"></span>Open to Work</span>
        </div>
        <div class="hero-info">
          <div class="hero-eyebrow">@SpringBootApplication · dev.jayparmar</div>
          <h1 class="hero-name">${esc(p.name)}</h1>
          <div class="hero-role">${esc(p.role)}</div>
          <p class="hero-summary">${esc(p.summary)}</p>
          <div class="hero-meta-row">
            <span class="meta-chip"><strong>Experience:</strong> ${esc(p.experienceYears)}</span>
            <span class="meta-chip"><strong>Location:</strong> ${esc(p.location)}</span>
            <span class="meta-chip"><strong>Core:</strong> Java 8/17 · Spring Boot · Angular</span>
            <span class="meta-chip"><strong>B.E. CS:</strong> 7.5/10 CGPA</span>
          </div>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(p.resumePdf)}" download="Jay_Parmar_Resume.pdf">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M8 2.5v7.5m0 0l-3-3m3 3l3-3M3 12.8h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Download Resume (PDF)
            </a>
            <button class="btn btn-run" data-action="run">▶ Run Application</button>
            <button class="btn" data-open-file="README.md">View README.md</button>
            <button class="btn" data-open-file="ContactController.java">Contact Me</button>
          </div>
        </div>
      </div>

      <div class="overview-grid">
        <button class="overview-card" data-open-file="XomicInfotech.java">
          <div class="ov-card-top">
            ${getFileIcon("spring", "S")}
            <span class="ov-card-file">experience/XomicInfotech.java</span>
          </div>
          <div class="ov-card-title">Xomic Infotech Pvt. Ltd.</div>
          <div class="ov-card-desc">Java Full Stack Developer · Aug 2025 – Aug 2026 · e-Tender, e-Auction &amp; Draw Management.</div>
        </button>
        <button class="overview-card" data-open-file="HsvpEAuctionPortal.java">
          <div class="ov-card-top">
            ${getFileIcon("spring", "S")}
            <span class="ov-card-file">projects/HsvpEAuctionPortal.java</span>
          </div>
          <div class="ov-card-title">HSVP e-Auction Portal</div>
          <div class="ov-card-desc">Bid validation, EMD tracking, live auctions, Angular + Spring Boot + Redis caching.</div>
        </button>
        <button class="overview-card" data-open-file="IdbiAuctionTenderPlatform.java">
          <div class="ov-card-top">
            ${getFileIcon("spring", "S")}
            <span class="ov-card-file">projects/IdbiAuctionTenderPlatform.java</span>
          </div>
          <div class="ov-card-title">IDBI e-Auction &amp; e-Tender</div>
          <div class="ov-card-desc">Spring Boot microservices, OpenFeign, Kafka, RabbitMQ, Oracle DB, Docker &amp; GitLab CI/CD.</div>
        </button>
        <button class="overview-card" data-open-file="TechnicalStack.java">
          <div class="ov-card-top">
            ${getFileIcon("java", "C")}
            <span class="ov-card-file">skills/TechnicalStack.java</span>
          </div>
          <div class="ov-card-title">Technical Stack (7 Categories)</div>
          <div class="ov-card-desc">Java 8/17, Spring Security/JWT, JPA/Hibernate, SQL tuning, Redis, Kafka, Angular &amp; Docker.</div>
        </button>
      </div>

      <div class="section-divider-bar">PortfolioApplication.java — Source View (click any underlined class to navigate)</div>
    `;
  }

  function buildProjectArchCard(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return "";
    return `
      <div class="arch-card">
        <div class="arch-header">
          <div>
            <div class="arch-title">${esc(proj.name)}</div>
            <div class="arch-sub">${esc(proj.client)}</div>
          </div>
          <span class="meta-chip" style="color:var(--accent-green-bright)">Architecture Overview</span>
        </div>
        <div class="arch-flow">
          ${proj.architecture
            .map(
              (node, i) => `
            <div class="arch-node ${node.tone}">
              <strong>${esc(node.title)}</strong>
              <span>${esc(node.sub)}</span>
            </div>
            ${i < proj.architecture.length - 1 ? '<span class="arch-arrow">→</span>' : ""}`
            )
            .join("")}
        </div>
        <div class="stack-pills">
          ${proj.tech.map((t) => `<span class="stack-pill">${esc(t)}</span>`).join("")}
        </div>
      </div>
      <div class="section-divider-bar">${esc(proj.fileId)} — Implementation Summary</div>
    `;
  }

  function buildHttpClientPanel() {
    const p = DATA.profile;
    return `
      <div class="http-client-panel">
        <div class="http-bar">
          <span class="http-method post">POST</span>
          <span class="http-url">/api/v1/contact/messages</span>
          <button class="btn btn-run" id="httpRunBtn" style="padding:4px 10px;font-size:11.5px">▶ Send Request</button>
          <button class="btn" id="httpGetBtn" style="padding:4px 10px;font-size:11.5px">GET Details</button>
        </div>
        <div class="http-body">
          <div>
            <div class="contact-quick-grid">
              <button class="contact-tile" data-copy="${esc(p.email)}" data-copy-label="Email">
                <span class="contact-tile-label">Email (click to copy)</span>
                <span class="contact-tile-val">${esc(p.email)}</span>
              </button>
              <button class="contact-tile" data-copy="${esc(p.phone)}" data-copy-label="Phone">
                <span class="contact-tile-label">Phone (click to copy)</span>
                <span class="contact-tile-val">${esc(p.phone)}</span>
              </button>
              <a class="contact-tile" href="${esc(p.linkedin)}" target="_blank" rel="noopener">
                <span class="contact-tile-label">LinkedIn ↗</span>
                <span class="contact-tile-val">${esc(p.linkedinLabel)}</span>
              </a>
              <a class="contact-tile" href="${esc(p.github)}" target="_blank" rel="noopener">
                <span class="contact-tile-label">GitHub ↗</span>
                <span class="contact-tile-val">${esc(p.githubLabel)}</span>
              </a>
            </div>
            <div class="http-form">
              <input class="ide-input" id="msgName" type="text" placeholder="Your name (e.g. Hiring Manager)" />
              <input class="ide-input" id="msgEmail" type="email" placeholder="Your email address" />
              <textarea class="ide-textarea" id="msgBody" placeholder="Write a message regarding Java / Spring Boot opportunities..."></textarea>
            </div>
          </div>
          <div>
            <div class="resp-status" id="httpRespStatus">● Ready — click GET Details or Send Request</div>
            <pre class="http-response" id="httpResponse">${esc(
              JSON.stringify(
                {
                  name: p.name,
                  role: p.role,
                  location: p.location,
                  email: p.email,
                  phone: p.phone,
                  linkedin: p.linkedin,
                  github: p.github
                },
                null,
                2
              )
            )}</pre>
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">
              <a class="btn btn-primary" href="mailto:${esc(p.email)}?subject=Opportunity%20for%20Jay%20Parmar" style="padding:5px 11px;font-size:11.5px">Open Email Client</a>
              <button class="btn" id="copyContactJsonBtn" style="padding:5px 11px;font-size:11.5px">Copy JSON</button>
            </div>
          </div>
        </div>
      </div>
      <div class="section-divider-bar">ContactController.java — Spring REST Controller</div>
    `;
  }

  function buildMarkdownPreview() {
    const p = DATA.profile;
    return `
      <div class="md-preview">
        <div class="md-header">
          <div class="md-header-left">
            <div class="md-avatar"><img src="${esc(p.avatar)}" alt="${esc(p.name)}" /></div>
            <div>
              <h1>${esc(p.name)}</h1>
              <div class="md-subtitle">${esc(p.role)}</div>
              <div class="md-contact-line">
                <span>${esc(p.location)}</span>
                <span>•</span>
                <a href="tel:${esc(p.phone)}">${esc(p.phone)}</a>
                <span>•</span>
                <a href="mailto:${esc(p.email)}">${esc(p.email)}</a>
                <span>•</span>
                <a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
                <span>•</span>
                <a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a class="btn btn-primary" href="${esc(p.resumePdf)}" download="Jay_Parmar_Resume.pdf">Download Resume (PDF)</a>
            <button class="btn" id="mdPrintBtn">Print</button>
            <button class="btn" data-open-file="ContactController.java">Contact API</button>
          </div>
        </div>

        <div class="md-section">
          <h2>Professional Summary</h2>
          <p>${esc(p.summary)}</p>
        </div>

        <div class="md-section">
          <h2>Technical Skills</h2>
          <div class="md-skills-grid">
            ${DATA.skills
              .map(
                (s) => `
              <div class="md-skill-box">
                <div class="md-skill-cat">${esc(s.category)}</div>
                <div class="md-skill-tags">${s.items.map((i) => `<span class="md-tag">${esc(i)}</span>`).join("")}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="md-section">
          <h2>Professional Experience</h2>
          ${DATA.experience
            .map(
              (exp) => `
            <div class="md-exp-card">
              <div class="md-exp-head">
                <div class="md-exp-title">${esc(exp.company)} — ${esc(exp.role)}</div>
                <div class="md-exp-date">${esc(exp.period)}</div>
              </div>
              <div class="md-exp-sub">${esc(exp.location)}</div>
              <ul>${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
            </div>`
            )
            .join("")}
        </div>

        <div class="md-section">
          <h2>Key Projects</h2>
          ${DATA.projects
            .map(
              (proj) => `
            <div class="md-exp-card">
              <div class="md-exp-head">
                <div class="md-exp-title">${esc(proj.name)}</div>
                <button class="btn" style="padding:2px 8px;font-size:11px" data-open-file="${esc(proj.fileId)}">Open .java</button>
              </div>
              <div class="md-exp-sub">${esc(proj.client)}</div>
              <div class="stack-pills" style="margin-bottom:8px">${proj.tech.map((t) => `<span class="stack-pill">${esc(t)}</span>`).join("")}</div>
              <ul>${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
            </div>`
            )
            .join("")}
        </div>

        <div class="md-section">
          <h2>Education</h2>
          ${DATA.education
            .map(
              (ed) => `
            <div class="md-exp-card">
              <div class="md-exp-head">
                <div class="md-exp-title">${esc(ed.degree)}</div>
                <div class="md-exp-date">${esc(ed.period)}</div>
              </div>
              <div class="md-exp-sub">${esc(ed.institution)}, ${esc(ed.location)} · <strong>CGPA: ${esc(ed.cgpa)}</strong></div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function buildMarkdownToolbar() {
    return `
      <div class="md-toolbar-strip">
        <span class="md-toolbar-label">docs/README.md · ${state.mdViewMode === "preview" ? "Formatted Resume Preview" : "Raw Markdown Source"}</span>
        <div class="md-toolbar-right">
          <div class="mode-toggle" title="Toggle Markdown View">
            <button class="mode-btn ${state.mdViewMode === "preview" ? "active" : ""}" data-md-mode="preview">Preview</button>
            <button class="mode-btn ${state.mdViewMode === "code" ? "active" : ""}" data-md-mode="code">Code</button>
          </div>
          <a class="btn btn-primary" style="padding:3px 10px;font-size:11px" href="${esc(DATA.profile.resumePdf)}" download="Jay_Parmar_Resume.pdf">Download PDF</a>
          <button class="btn" style="padding:3px 9px;font-size:11px" id="printResumeBtn">Print</button>
        </div>
      </div>
    `;
  }

  function bindMarkdownToolbar() {
    el.editorArea.querySelectorAll("[data-md-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.mdViewMode = b.dataset.mdMode;
        renderEditor();
      });
    });
    const printTop = document.getElementById("printResumeBtn");
    if (printTop) printTop.addEventListener("click", () => window.print());
  }

  function renderEditor() {
    const file = DATA.files[state.activeFile];
    let html = "";

    if (file.hasMarkdownPreview) {
      html += buildMarkdownToolbar();
    }

    if (file.hasMarkdownPreview && state.mdViewMode === "preview") {
      html += buildMarkdownPreview();
      el.editorArea.innerHTML = html;
      el.editorArea.scrollTop = 0;
      const printBtn = document.getElementById("mdPrintBtn");
      if (printBtn) printBtn.addEventListener("click", () => window.print());
      bindMarkdownToolbar();
      bindOpenFileLinks(el.editorArea);
      return;
    }

    if (file.hasOverview) {
      html += buildOverviewHero();
    }
    if (file.projectId) {
      html += buildProjectArchCard(file.projectId);
    }
    if (file.hasHttpClient) {
      html += buildHttpClientPanel();
    }
    html += buildCodeLinesHtml(file);
    el.editorArea.innerHTML = html;
    el.editorArea.scrollTop = 0;
    if (file.hasMarkdownPreview) {
      bindMarkdownToolbar();
    }

    // Bind interactive code lines
    el.editorArea.querySelectorAll(".code-line").forEach((row) => {
      row.addEventListener("click", () => {
        const ln = Number(row.dataset.line);
        state.activeLine = ln;
        el.editorArea.querySelectorAll(".code-line.active-line").forEach((r) => r.classList.remove("active-line"));
        row.classList.add("active-line");
        el.statusCursor.textContent = `Ln ${ln}, Col 1`;
      });
    });

    bindOpenFileLinks(el.editorArea);
    el.editorArea.querySelectorAll("[data-action='run']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        runPortfolioApp();
      });
    });

    // Bind Contact HTTP Client controls
    if (file.hasHttpClient) {
      bindHttpClient();
    }
  }

  function bindOpenFileLinks(scope) {
    scope.querySelectorAll("[data-open-file]").forEach((node) => {
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        openFile(node.dataset.openFile);
      });
    });
  }

  function bindHttpClient() {
    el.editorArea.querySelectorAll("[data-copy]").forEach((tile) => {
      tile.addEventListener("click", () => {
        copyText(tile.dataset.copy, tile.dataset.copyLabel);
      });
    });

    const respEl = document.getElementById("httpResponse");
    const statusEl = document.getElementById("httpRespStatus");
    const getBtn = document.getElementById("httpGetBtn");
    const runBtn = document.getElementById("httpRunBtn");
    const copyJsonBtn = document.getElementById("copyContactJsonBtn");

    if (getBtn) {
      getBtn.addEventListener("click", () => {
        const p = DATA.profile;
        statusEl.textContent = "HTTP/1.1 200 OK · 12 ms · application/json";
        respEl.textContent = JSON.stringify(
          {
            name: p.name,
            role: p.role,
            location: p.location,
            phone: p.phone,
            email: p.email,
            linkedin: p.linkedin,
            github: p.github
          },
          null,
          2
        );
        showToast("GET /api/v1/contact", "200 OK — Contact details loaded.", "success");
      });
    }

    if (runBtn) {
      runBtn.addEventListener("click", () => {
        const name = (document.getElementById("msgName").value || "").trim();
        const email = (document.getElementById("msgEmail").value || "").trim();
        const msg = (document.getElementById("msgBody").value || "").trim();
        if (!name || !msg) {
          statusEl.textContent = "HTTP/1.1 400 Bad Request · Validation Error";
          statusEl.style.color = "var(--accent-red)";
          respEl.textContent = JSON.stringify(
            { status: 400, error: "Please enter both your name and a message." },
            null,
            2
          );
          return;
        }
        statusEl.style.color = "var(--accent-green-bright)";
        statusEl.textContent = "HTTP/1.1 200 OK · Message payload prepared";
        const payload = {
          status: "PREPARED",
          to: DATA.profile.email,
          from: email || "not-provided",
          senderName: name,
          message: msg,
          note: "This static portfolio has no backend mail server. Click 'Open Email Client' below to send directly."
        };
        respEl.textContent = JSON.stringify(payload, null, 2);
        const mailSubject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const mailBody = encodeURIComponent(`${msg}\n\n— ${name}${email ? ` (${email})` : ""}`);
        showToast("Request validated", "Opening email draft option or copy payload.", "success");
        const existingMailLink = el.editorArea.querySelector("a[href^='mailto:']");
        if (existingMailLink) {
          existingMailLink.href = `mailto:${DATA.profile.email}?subject=${mailSubject}&body=${mailBody}`;
        }
      });
    }

    if (copyJsonBtn) {
      copyJsonBtn.addEventListener("click", () => copyText(respEl.textContent, "JSON response"));
    }
  }

  /* ==========================================================================
     Bottom Panel (Run / Terminal / Problems / Git)
     ========================================================================== */
  function openBottomPanel(tabName) {
    state.bottomExpanded = true;
    state.bottomTab = tabName;
    el.bottomPanel.classList.remove("collapsed");
    document.querySelectorAll("[data-bottom-tab]").forEach((t) => {
      t.classList.toggle("active", t.dataset.bottomTab === tabName);
    });
    renderBottomContent();
  }

  function toggleBottomPanel() {
    state.bottomExpanded = !state.bottomExpanded;
    el.bottomPanel.classList.toggle("collapsed", !state.bottomExpanded);
    if (state.bottomExpanded) renderBottomContent();
  }

  function runPortfolioApp() {
    openBottomPanel("run");
    if (state.runRunning) return;
    state.runRunning = true;
    state.runLogs = [];
    renderBottomContent();
    setStatus("Running PortfolioApplication...");

    const steps = [
      { kind: "dim", text: "$ java -jar jay-parmar-portfolio-1.0.0.jar" },
      {
        kind: "banner",
        text: "  .   ____          _            __ _ _\n /\\\\ / ___'_ __ _ _(_)_ __  __ _ \\ \\ \\ \\\n( ( )\\___ | '_ | '_| | '_ \\/ _` | \\ \\ \\ \\\n \\\\/  ___)| |_)| | | | | || (_| |  ) ) ) )\n  '  |____| .__|_| |_|_| |_\\__, | / / / /\n =========|_|==============|___/=/_/_/_/\n :: Spring Boot ::   Jay Parmar Portfolio"
      },
      { kind: "info", text: "INFO  Starting PortfolioApplication using Java 17 (supported: 8/17)" },
      { kind: "bean", text: "INFO  Loaded profile: Jay Parmar | Ahmedabad, Gujarat | 1+ year exp." },
      { kind: "bean", text: "INFO  Registered experience bean: Xomic Infotech Pvt. Ltd. (Aug 2025 – Aug 2026)" },
      { kind: "bean", text: "INFO  Initialized project module: HSVP e-Auction Portal (Spring Boot + Angular + Redis)" },
      { kind: "bean", text: "INFO  Initialized project module: IDBI e-Auction & e-Tender (Microservices + Kafka + RabbitMQ)" },
      { kind: "bean", text: "INFO  Security configured: Spring Security · JWT · RBAC" },
      { kind: "bean", text: "INFO  Contact API mapped: GET /api/v1/contact | POST /api/v1/contact/messages" },
      { kind: "success", text: "INFO  Started PortfolioApplication — ready for recruiters & engineering teams!" }
    ];

    let i = 0;
    const timer = setInterval(() => {
      if (i >= steps.length) {
        clearInterval(timer);
        state.runRunning = false;
        setStatus("PortfolioApplication is running · Click any tab to inspect");
        showToast("PortfolioApplication started", "All portfolio beans initialized cleanly.", "success");
        return;
      }
      state.runLogs.push(steps[i]);
      i += 1;
      if (state.bottomTab === "run") {
        renderBottomContent();
      }
    }, 180);
  }

  function runTerminalCommand(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    state.terminalHistory.push(cmd);
    state.historyIndex = state.terminalHistory.length;
    state.terminalLogs.push({ kind: "cmd", text: `jay@portfolio % ${cmd}` });

    const parts = cmd.split(/\s+/);
    const base = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");

    const p = DATA.profile;
    if (base === "help") {
      state.terminalLogs.push({
        kind: "out",
        text: [
          "Available commands:",
          "  whoami        Show developer profile summary",
          "  skills        List technical skills by category",
          "  experience    Show Xomic Infotech experience",
          "  projects      Show HSVP & IDBI key projects",
          "  education     Show degree & CGPA",
          "  resume        Download Jay_Parmar_Resume.pdf",
          "  contact       Show email, phone & social links",
          "  ls            List project files",
          "  open <file>   Open file in editor (e.g. open README.md)",
          "  java -version Print Java version",
          "  mvn           Simulate spring-boot:run",
          "  clear         Clear terminal"
        ].join("\n")
      });
    } else if (base === "whoami") {
      state.terminalLogs.push({
        kind: "out",
        text: `${p.name} — ${p.role}\n${p.location} | ${p.experienceYears} experience\nDomains: ${p.domains.join(", ")}`
      });
    } else if (base === "skills") {
      state.terminalLogs.push({
        kind: "out",
        text: DATA.skills.map((s) => `${s.category}: ${s.items.join(", ")}`).join("\n")
      });
    } else if (base === "experience") {
      const e = DATA.experience[0];
      state.terminalLogs.push({
        kind: "out",
        text: `${e.company} | ${e.role} (${e.period})\n` + e.highlights.map((h) => `  • ${h}`).join("\n")
      });
    } else if (base === "projects") {
      state.terminalLogs.push({
        kind: "out",
        text: DATA.projects
          .map((pr) => `• ${pr.name} (${pr.client})\n  Stack: ${pr.tech.join(", ")}`)
          .join("\n\n")
      });
    } else if (base === "education") {
      const ed = DATA.education[0];
      state.terminalLogs.push({
        kind: "out",
        text: `${ed.degree}\n${ed.institution}, ${ed.location} | ${ed.period} | CGPA: ${ed.cgpa}`
      });
    } else if (base === "resume" || base === "download") {
      const a = document.createElement("a");
      a.href = p.resumePdf;
      a.download = "Jay_Parmar_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      state.terminalLogs.push({ kind: "out", text: "Downloading Jay_Parmar_Resume.pdf..." });
      showToast("Resume Download", "Downloading Jay_Parmar_Resume.pdf", "success");
    } else if (base === "contact") {
      state.terminalLogs.push({
        kind: "out",
        text: `Email:    ${p.email}\nPhone:    ${p.phone}\nLocation: ${p.location}\nLinkedIn: ${p.linkedin}\nGitHub:   ${p.github}`
      });
    } else if (base === "ls") {
      state.terminalLogs.push({
        kind: "out",
        text: Object.keys(DATA.files).join("  ")
      });
    } else if (base === "open" || base === "cat") {
      const match = Object.keys(DATA.files).find((k) => k.toLowerCase() === arg.toLowerCase());
      if (match) {
        openFile(match);
        state.terminalLogs.push({ kind: "out", text: `Opened ${match} in editor.` });
      } else {
        state.terminalLogs.push({ kind: "out", text: `File not found: ${arg}. Try 'ls'.` });
      }
    } else if (base === "java") {
      state.terminalLogs.push({
        kind: "out",
        text: 'openjdk version "17" LTS (also experienced with Java 8)\nIDE: IntelliJ IDEA'
      });
    } else if (base === "mvn") {
      runPortfolioApp();
      return;
    } else if (base === "clear") {
      state.terminalLogs = [];
    } else {
      state.terminalLogs.push({
        kind: "out",
        text: `command not found: ${cmd}. Type 'help' for available commands.`
      });
    }

    renderBottomContent();
  }

  function renderBottomContent() {
    if (state.bottomTab === "run") {
      if (state.runLogs.length === 0) {
        el.bottomContent.innerHTML = `<div class="log-dim">Click the green ▶ Run button in the top toolbar to start PortfolioApplication.</div>`;
        return;
      }
      el.bottomContent.innerHTML = state.runLogs
        .map((l) => `<div class="log-line log-${l.kind}">${esc(l.text)}</div>`)
        .join("");
      el.bottomContent.scrollTop = el.bottomContent.scrollHeight;
      return;
    }

    if (state.bottomTab === "terminal") {
      el.bottomContent.innerHTML =
        state.terminalLogs
          .map((l) => {
            if (l.kind === "cmd") return `<div class="term-cmd">${esc(l.text)}</div>`;
            if (l.kind === "dim") return `<div class="log-dim" style="margin-bottom:6px">${esc(l.text)}</div>`;
            return `<div class="term-out">${esc(l.text)}</div>`;
          })
          .join("") +
        `<div class="term-input-row">
          <span class="term-prompt">jay@portfolio %</span>
          <input type="text" class="term-input" id="terminalInput" placeholder="type 'help', 'skills', 'projects', 'contact'..." autocomplete="off" />
        </div>`;

      const input = document.getElementById("terminalInput");
      if (input) {
        input.focus();
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            runTerminalCommand(input.value);
          } else if (e.key === "ArrowUp") {
            if (state.historyIndex > 0) {
              state.historyIndex -= 1;
              input.value = state.terminalHistory[state.historyIndex] || "";
            }
          } else if (e.key === "ArrowDown") {
            if (state.historyIndex < state.terminalHistory.length - 1) {
              state.historyIndex += 1;
              input.value = state.terminalHistory[state.historyIndex] || "";
            } else {
              state.historyIndex = state.terminalHistory.length;
              input.value = "";
            }
          } else if (e.key === "Tab") {
            e.preventDefault();
            const val = input.value.trim().toLowerCase();
            const cmds = ["help", "whoami", "skills", "experience", "projects", "education", "contact", "ls", "open ", "clear", "java -version", "mvn spring-boot:run"];
            const found = cmds.find((c) => c.startsWith(val));
            if (found) input.value = found;
          }
        });
      }
      el.bottomContent.scrollTop = el.bottomContent.scrollHeight;
      return;
    }

    if (state.bottomTab === "problems") {
      el.bottomContent.innerHTML = `<div class="log-success">✓ No problems found in jay-parmar-portfolio</div><div class="log-dim" style="margin-top:4px">• All resume data verified\n• Java 8/17, Spring Boot, JPA/Hibernate, Security, Kafka, RabbitMQ, Redis, Docker ready</div>`;
      return;
    }

    if (state.bottomTab === "gitlog") {
      el.bottomContent.innerHTML = DATA.gitLog
        .map(
          (g) => `<div class="log-line"><span class="log-warn">${esc(g.hash)}</span> <span class="log-bean">${esc(g.branch ? `[${g.branch}] ` : "")}</span>${esc(g.message)} <span class="log-dim">— ${esc(g.meta)}</span></div>`
        )
        .join("");
    }
  }

  /* ==========================================================================
     Search Everywhere Modal (Shift+Shift / Cmd+K / Ctrl+K)
     ========================================================================== */
  function buildSearchIndex() {
    const items = [];
    Object.values(DATA.files).forEach((f) => {
      items.push({
        scope: "files",
        kind: f.lang,
        title: f.label,
        sub: f.breadcrumbs.slice(-2).join(" / "),
        icon: getFileIcon(f.icon, f.iconText),
        action: () => openFile(f.id)
      });
    });
    DATA.skills.forEach((cat) => {
      cat.items.forEach((skill) => {
        items.push({
          scope: "skills",
          kind: "Skill",
          title: skill,
          sub: cat.category,
          icon: getFileIcon("java", "S"),
          action: () => openFile("TechnicalStack.java")
        });
      });
    });
    items.push(
      {
        scope: "actions",
        kind: "Action",
        title: "Run PortfolioApplication.main()",
        sub: "Boot simulated Spring Boot console",
        icon: `<span class="file-ico ico-spring">▶</span>`,
        action: runPortfolioApp
      },
      {
        scope: "actions",
        kind: "Action",
        title: "Toggle Theme (Dark / Light)",
        sub: "Switch between IntelliJ New UI Dark and Light",
        icon: `<span class="file-ico ico-json">◐</span>`,
        action: () => applyTheme(state.theme === "dark" ? "light" : "dark")
      },
      {
        scope: "actions",
        kind: "Action",
        title: "Open Terminal",
        sub: "Interactive portfolio CLI",
        icon: `<span class="file-ico ico-controller">&gt;_</span>`,
        action: () => openBottomPanel("terminal")
      },
      {
        scope: "actions",
        kind: "Action",
        title: "Download Resume (PDF)",
        sub: "Jay_Parmar_Resume.pdf",
        icon: `<span class="file-ico ico-pdf">PDF</span>`,
        action: () => {
          const a = document.createElement("a");
          a.href = DATA.profile.resumePdf;
          a.download = "Jay_Parmar_Resume.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
          showToast("Resume Download", "Downloading Jay_Parmar_Resume.pdf", "success");
        }
      },
      {
        scope: "actions",
        kind: "Action",
        title: "Print / Save Resume as PDF",
        sub: "Clean single-page print layout",
        icon: `<span class="file-ico ico-md">P</span>`,
        action: () => window.print()
      },
      {
        scope: "actions",
        kind: "Action",
        title: "Copy Email Address",
        sub: DATA.profile.email,
        icon: `<span class="file-ico ico-yaml">@</span>`,
        action: () => copyText(DATA.profile.email, "Email")
      }
    );
    return items;
  }

  const SEARCH_ITEMS = buildSearchIndex();

  function openSearchModal() {
    state.searchOpen = true;
    state.searchIndex = 0;
    el.searchModal.classList.remove("hidden");
    el.searchInput.value = "";
    renderSearchResults();
    setTimeout(() => el.searchInput.focus(), 10);
  }

  function closeSearchModal() {
    state.searchOpen = false;
    el.searchModal.classList.add("hidden");
  }

  function renderSearchResults() {
    const q = el.searchInput.value.trim().toLowerCase();
    const matches = SEARCH_ITEMS.filter((item) => {
      if (state.searchScope !== "all" && item.scope !== state.searchScope) return false;
      if (!q) return true;
      return `${item.title} ${item.sub} ${item.kind}`.toLowerCase().includes(q);
    }).slice(0, 14);

    state.searchMatches = matches;
    if (state.searchIndex >= matches.length) state.searchIndex = 0;

    if (matches.length === 0) {
      el.searchResults.innerHTML = `<li style="padding:18px;text-align:center;color:var(--text-muted)">No matches found for "${esc(q)}"</li>`;
      return;
    }

    el.searchResults.innerHTML = matches
      .map(
        (m, idx) => `
      <li class="search-result-item ${idx === state.searchIndex ? "active" : ""}" data-sr-idx="${idx}">
        <div class="sr-left">
          ${m.icon}
          <div>
            <div class="sr-title">${esc(m.title)}</div>
            <div class="sr-sub">${esc(m.sub)}</div>
          </div>
        </div>
        <span class="sr-kind">${esc(m.kind)}</span>
      </li>`
      )
      .join("");

    el.searchResults.querySelectorAll("[data-sr-idx]").forEach((li) => {
      li.addEventListener("click", () => {
        const idx = Number(li.dataset.srIdx);
        closeSearchModal();
        state.searchMatches[idx].action();
      });
    });
  }

  /* ==========================================================================
     Dedicated Print Resume Builder
     ========================================================================== */
  function buildPrintResume() {
    const p = DATA.profile;
    el.printResume.innerHTML = `
      <div class="pr-header">
        <h1>${esc(p.name.toUpperCase())}</h1>
        <div class="pr-role">${esc(p.role)}</div>
        <div class="pr-contact">${esc(p.phone)} | ${esc(p.email)} | ${esc(p.location)} | ${esc(p.linkedinLabel)} | ${esc(p.githubLabel)}</div>
      </div>
      <div class="pr-sec">
        <h2>Professional Summary</h2>
        <p>${esc(p.summary)}</p>
      </div>
      <div class="pr-sec">
        <h2>Technical Skills</h2>
        ${DATA.skills.map((s) => `<p><strong>${esc(s.category)}:</strong> ${esc(s.items.join(", "))}</p>`).join("")}
      </div>
      <div class="pr-sec">
        <h2>Professional Experience</h2>
        ${DATA.experience
          .map(
            (e) => `
          <div class="pr-row"><span>${esc(e.company)} | ${esc(e.role)}</span><span>${esc(e.period)}</span></div>
          <div class="pr-sub">${esc(e.location)}</div>
          <ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
          )
          .join("")}
      </div>
      <div class="pr-sec">
        <h2>Key Projects</h2>
        ${DATA.projects
          .map(
            (pr) => `
          <div class="pr-row"><span>${esc(pr.name)}</span><span>${esc(pr.client)}</span></div>
          <div class="pr-sub">Tech Stack: ${esc(pr.tech.join(", "))}</div>
          <ul>${pr.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
          )
          .join("")}
      </div>
      <div class="pr-sec">
        <h2>Education</h2>
        ${DATA.education
          .map(
            (ed) => `
          <div class="pr-row"><span>${esc(ed.degree)} | ${esc(ed.institution)}, ${esc(ed.location)}</span><span>${esc(ed.period)}</span></div>
          <div class="pr-sub">CGPA: ${esc(ed.cgpa)}</div>`
          )
          .join("")}
      </div>
    `;
  }

  /* ==========================================================================
     Wire Events & Keyboard Shortcuts
     ========================================================================== */
  function bindEvents() {
    document.getElementById("projectHomeBtn").addEventListener("click", () => openFile("PortfolioApplication.java"));
    document.getElementById("toolbarAvatarBtn").addEventListener("click", () => openFile("AboutMe.java"));
    document.getElementById("openResumeBtn").addEventListener("click", () => {
      state.mdViewMode = "preview";
      openFile("README.md");
    });
    document.getElementById("runAppBtn").addEventListener("click", runPortfolioApp);
    document.getElementById("runConfigBtn").addEventListener("click", runPortfolioApp);
    document.getElementById("debugAppBtn").addEventListener("click", () => {
      state.activeLeftPanel = "services";
      renderLeftSidebar();
      openFile("IdbiAuctionTenderPlatform.java");
      showToast("Architecture Inspector", "Viewing Services & Spring Boot microservices flow.", "info");
    });
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
    document.getElementById("gitBranchBtn").addEventListener("click", () => {
      state.activeLeftPanel = "git";
      renderLeftSidebar();
    });
    document.getElementById("statusBranchBtn").addEventListener("click", () => {
      state.activeLeftPanel = "git";
      renderLeftSidebar();
    });
    document.getElementById("statusNotifyBtn").addEventListener("click", () => {
      showToast("Keyboard Shortcuts", "Press ⇧⇧ or ⌘K/Ctrl+K for Search Everywhere, ▶ to boot Spring.", "info");
    });

    // Left tool stripe buttons
    document.querySelectorAll("[data-left-panel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.leftPanel;
        state.activeLeftPanel = state.activeLeftPanel === p ? null : p;
        renderLeftSidebar();
      });
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      state.activeLeftPanel = state.activeLeftPanel ? null : "project";
      renderLeftSidebar();
    });
    el.sidebarBackdrop.addEventListener("click", closeMobileSidebar);
    document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);

    let allExpanded = true;
    document.getElementById("expandAllBtn").addEventListener("click", () => {
      if (state.activeLeftPanel !== "project") return;
      allExpanded = !allExpanded;
      for (const k of state.folderState.keys()) {
        if (k === "/jay-parmar-portfolio") continue;
        state.folderState.set(k, allExpanded);
      }
      renderLeftSidebar();
    });

    // Right tool stripe
    document.querySelectorAll("[data-right-panel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.rightPanel;
        state.activeRightPanel = state.activeRightPanel === p ? null : p;
        renderRightSidebar();
      });
    });
    document.getElementById("closeRightSidebarBtn").addEventListener("click", () => {
      state.activeRightPanel = null;
      renderRightSidebar();
    });

    // Bottom panel triggers
    document.getElementById("stripeTerminalBtn").addEventListener("click", () => openBottomPanel("terminal"));
    document.getElementById("stripeRunBtn").addEventListener("click", () => openBottomPanel("run"));
    document.getElementById("toggleBottomBtn").addEventListener("click", toggleBottomPanel);
    document.getElementById("clearBottomBtn").addEventListener("click", () => {
      if (state.bottomTab === "terminal") state.terminalLogs = [];
      if (state.bottomTab === "run") state.runLogs = [];
      renderBottomContent();
    });
    document.querySelectorAll("[data-bottom-tab]").forEach((tab) => {
      tab.addEventListener("click", () => openBottomPanel(tab.dataset.bottomTab));
    });

    // Resizable bottom panel
    let dragging = false;
    el.bottomResizeHandle.addEventListener("mousedown", (e) => {
      dragging = true;
      e.preventDefault();
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const newH = window.innerHeight - e.clientY - 24;
      el.bottomPanel.style.height = `${Math.min(Math.max(newH, 120), window.innerHeight * 0.6)}px`;
    });
    window.addEventListener("mouseup", () => { dragging = false; });

    // Mobile Rotate / Fullscreen helper
    const rotateTip = document.getElementById("rotateTip");
    const rotateClose = document.getElementById("rotateTipClose");
    const rotateBtn = document.getElementById("rotateFullscreenBtn");
    if (rotateClose && rotateTip) {
      rotateClose.addEventListener("click", () => {
        rotateTip.classList.add("dismissed");
      });
    }
    if (rotateBtn) {
      rotateBtn.addEventListener("click", async () => {
        try {
          if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
          }
          if (screen.orientation && screen.orientation.lock) {
            await screen.orientation.lock("landscape");
          } else {
            showToast("Rotate your phone", "Turn your device sideways for the full IntelliJ view.", "info");
          }
        } catch {
          showToast("Rotate your phone", "Turn your device sideways for the full IntelliJ view.", "info");
        }
      });
    }

    // Search modal events
    document.getElementById("searchEverywhereBtn").addEventListener("click", openSearchModal);
    el.searchModal.addEventListener("click", (e) => {
      if (e.target === el.searchModal) closeSearchModal();
    });
    el.searchInput.addEventListener("input", () => {
      state.searchIndex = 0;
      renderSearchResults();
    });
    el.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.searchIndex = (state.searchIndex + 1) % Math.max(1, state.searchMatches.length);
        renderSearchResults();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.searchIndex = (state.searchIndex - 1 + state.searchMatches.length) % Math.max(1, state.searchMatches.length);
        renderSearchResults();
      } else if (e.key === "Enter" && state.searchMatches[state.searchIndex]) {
        e.preventDefault();
        const item = state.searchMatches[state.searchIndex];
        closeSearchModal();
        item.action();
      }
    });
    document.querySelectorAll("[data-scope]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.searchScope = tab.dataset.scope;
        document.querySelectorAll("[data-scope]").forEach((t) => t.classList.toggle("active", t === tab));
        renderSearchResults();
      });
    });

    // Global keyboard shortcuts (Cmd/Ctrl+K or Double Shift for Search Everywhere)
    let lastShiftTime = 0;
    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        state.searchOpen ? closeSearchModal() : openSearchModal();
      } else if (e.key === "Escape" && state.searchOpen) {
        closeSearchModal();
      } else if (e.key === "Shift" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const now = Date.now();
        if (now - lastShiftTime < 350) {
          openSearchModal();
          lastShiftTime = 0;
        } else {
          lastShiftTime = now;
        }
      }
    });
  }

  /* Boot */
  function init() {
    applyTheme(state.theme);
    if (window.innerWidth <= 820) {
      state.activeLeftPanel = null;
    }
    buildPrintResume();
    renderLeftSidebar();
    renderRightSidebar();
    renderTabs();
    renderBreadcrumb();
    renderEditor();
    bindEvents();
  }

  init();
})();
