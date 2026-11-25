// add/catalogo.js - Búsqueda en vivo, normalización de acentos, atajos y accesibilidad

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const btnClear = document.getElementById('btnClear');
  const shortcutHint = document.getElementById('shortcutHint');
  const cards = document.querySelectorAll('.app-card');
  const emptyState = document.getElementById('emptyState');
  const liveStatus = document.getElementById('searchStatus');

  function normalizeText(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function filterApps() {
    const rawQuery = searchInput ? searchInput.value.trim() : '';
    const query = normalizeText(rawQuery);
    let visibleCount = 0;

    if (rawQuery.length > 0) {
      if (btnClear) btnClear.style.display = 'block';
      if (shortcutHint) shortcutHint.style.display = 'none';
    } else {
      if (btnClear) btnClear.style.display = 'none';
      if (shortcutHint) shortcutHint.style.display = 'block';
    }

    cards.forEach(card => {
      const title = normalizeText(card.getAttribute('data-title') || card.querySelector('.card-title')?.innerText || '');
      const desc = normalizeText(card.getAttribute('data-desc') || card.querySelector('.card-description')?.innerText || '');

      if (title.includes(query) || desc.includes(query)) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (emptyState) {
      if (visibleCount === 0 && cards.length > 0) {
        emptyState.style.display = 'block';
      } else {
        emptyState.style.display = 'none';
      }
    }

    if (liveStatus) {
      if (rawQuery.length > 0) {
        liveStatus.textContent = visibleCount === 1 
          ? '1 utilidad encontrada' 
          : `${visibleCount} utilidades encontradas`;
      } else {
        liveStatus.textContent = '';
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterApps);
  }

  if (btnClear) {
    btnClear.addEventListener('click', () => {
      searchInput.value = '';
      filterApps();
      searchInput.focus();
    });
  }

  // Atajos de teclado: '/' para enfocar buscador, 'Esc' para limpiar
  document.addEventListener('keydown', (e) => {
    const activeElem = document.activeElement;
    const isInputActive = activeElem && (activeElem.tagName === 'INPUT' || activeElem.tagName === 'TEXTAREA');

    if (e.key === '/' && !isInputActive) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    } else if (e.key === 'Escape' && activeElem === searchInput) {
      searchInput.value = '';
      filterApps();
      searchInput.blur();
    }
  });
});