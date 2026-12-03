document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("appsGrid");
  const searchInput = document.getElementById("searchInput");
  const btnClear = document.getElementById("btnClear");
  const shortcutHint = document.getElementById("shortcutHint");
  const emptyState = document.getElementById("emptyState");
  const statusEl = document.getElementById("searchStatus");
  const footerDate = document.querySelector("footer p");

  let allCards = [];

  const escapar = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const formatearTitulo = (slug) =>
    String(slug || "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const renderizarApps = (apps) => {
    if (!grid) return;

    const emptyNode = emptyState || document.createElement("div");
    emptyNode.id = "emptyState";
    emptyNode.className = "empty-state";
    emptyNode.style.display = "none";
    if (!emptyNode.innerHTML.trim()) {
      emptyNode.innerHTML = "<p>No se encontraron utilidades PS3 / webMAN que coincidan con tu búsqueda.</p>";
    }

    if (!Array.isArray(apps) || apps.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="display:block;">
          <p>El catálogo PS3 + webMAN MOD está listo y esperando nuevas utilidades verificadas con su guía de uso.</p>
        </div>
      `;
      allCards = [];
      return;
    }

    const fragment = document.createDocumentFragment();
    apps.forEach((app) => {
      const titulo = escapar(formatearTitulo(app.nombre));
      const desc = escapar(String(app.descripcion || "").replace(/\s+/g, " ").trim());
      const href = escapar(`./${app.archivoHtml || (app.nombre + ".html")}`);

      const article = document.createElement("article");
      article.className = "card app-card";
      article.dataset.title = titulo;
      article.dataset.desc = desc;
      article.innerHTML = `
        <div>
          <span class="card-icon" aria-hidden="true">🎮</span>
          <h2 class="card-title">${titulo}</h2>
          <p class="card-description">${desc}</p>
        </div>
        <a href="${href}" class="card-button">Abrir utilidad</a>
      `;
      fragment.appendChild(article);
    });

    grid.innerHTML = "";
    grid.appendChild(fragment);
    grid.appendChild(emptyNode);
    allCards = Array.from(grid.querySelectorAll(".app-card"));
  };

  const aplicarFiltro = () => {
    if (!searchInput) return;
    const q = searchInput.value.trim().toLowerCase();

    if (btnClear) {
      btnClear.style.display = q ? "inline-flex" : "none";
    }
    if (shortcutHint) {
      shortcutHint.style.display = q ? "none" : "inline-block";
    }

    let visibles = 0;
    allCards.forEach((card) => {
      const t = (card.dataset.title || card.textContent || "").toLowerCase();
      const d = (card.dataset.desc || "").toLowerCase();
      const coincide = !q || t.includes(q) || d.includes(q);
      card.style.display = coincide ? "" : "none";
      if (coincide) visibles++;
    });

    const emptyEl = document.getElementById("emptyState");
    if (emptyEl && allCards.length > 0) {
      emptyEl.style.display = visibles === 0 ? "block" : "none";
    }

    if (statusEl) {
      statusEl.textContent = q
        ? `${visibles} utilidad(es) encontrada(s) para "${searchInput.value.trim()}"`
        : "";
    }
  };

  if (searchInput) {
    searchInput.addEventListener("input", aplicarFiltro);
  }

  if (btnClear && searchInput) {
    btnClear.addEventListener("click", () => {
      searchInput.value = "";
      aplicarFiltro();
      searchInput.focus();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      searchInput &&
      document.activeElement !== searchInput &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  fetch(`./add/catalogo.json?v=${Date.now()}`, { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error("No se pudo cargar add/catalogo.json"))))
    .then((data) => {
      renderizarApps(Array.isArray(data.apps) ? data.apps : []);
      if (footerDate && data.actualizado_en) {
        footerDate.textContent = `Catálogo PS3 HEN + webMAN MOD • Última actualización: ${data.actualizado_en}`;
      }
      aplicarFiltro();
    })
    .catch(() => {
      renderizarApps([]);
    });
});