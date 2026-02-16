// Sidebar — category filter list

export function renderSidebar(container, categories, activeCategory, onSelect) {
  const totalCount = categories.reduce((sum, c) => sum + c.count, 0);

  let html = `
    <div class="sidebar-header">
      <h2 class="sidebar-logo">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#logoGrad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#818cf8"/>
              <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
          </defs>
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
        ToolDock
      </h2>
    </div>
    <nav class="sidebar-nav">
      <div class="sidebar-section-label">Categories</div>
      <ul class="category-list">
        <li>
          <button class="category-btn ${activeCategory === null ? 'active' : ''}" data-category="__all__">
            <span class="category-name">All Bookmarks</span>
            <span class="category-count">${totalCount}</span>
          </button>
        </li>
  `;

  categories.forEach((cat) => {
    const isActive = activeCategory === cat.name;
    html += `
        <li>
          <button class="category-btn ${isActive ? 'active' : ''}" data-category="${escapeAttr(cat.name)}">
            <span class="category-name">${escapeHtml(cat.name)}</span>
            <span class="category-count">${cat.count}</span>
          </button>
        </li>
    `;
  });

  html += `
      </ul>
    </nav>
  `;

  container.innerHTML = html;

  // Wire events
  container.querySelectorAll('.category-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      onSelect(cat === '__all__' ? null : cat);
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
