// BookmarkCard — renders a single bookmark tile

export function createBookmarkCard(bookmark, { onEdit, onDelete }) {
  const card = document.createElement('div');
  card.className = 'bookmark-card';
  card.dataset.id = bookmark.id;

  const faviconSrc = bookmark.favicon || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236366f1"><rect width="24" height="24" rx="4"/><text x="12" y="17" font-size="14" fill="white" text-anchor="middle" font-family="sans-serif">?</text></svg>';

  card.innerHTML = `
    <div class="card-header">
      <img class="card-favicon" src="${faviconSrc}" alt="" loading="lazy" />
      <div class="card-category-tag">${escapeHtml(bookmark.category)}</div>
    </div>
    <div class="card-body">
      <h3 class="card-title">${escapeHtml(bookmark.name)}</h3>
      <p class="card-url">${escapeHtml(displayUrl(bookmark.url))}</p>
      ${bookmark.description ? `<p class="card-desc">${escapeHtml(bookmark.description)}</p>` : ''}
    </div>
    <div class="card-actions">
      <button class="btn-icon btn-open" title="Open in new tab" aria-label="Open bookmark">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      </button>
      <button class="btn-icon btn-edit" title="Edit" aria-label="Edit bookmark">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </button>
      <button class="btn-icon btn-delete" title="Delete" aria-label="Delete bookmark">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
      </button>
    </div>
  `;

  // Open bookmark
  card.querySelector('.btn-open').addEventListener('click', (e) => {
    e.stopPropagation();
    window.open(bookmark.url, '_blank', 'noopener');
  });

  // Also open on card body click
  card.querySelector('.card-body').addEventListener('click', () => {
    window.open(bookmark.url, '_blank', 'noopener');
  });
  card.querySelector('.card-body').style.cursor = 'pointer';

  // Edit
  card.querySelector('.btn-edit').addEventListener('click', (e) => {
    e.stopPropagation();
    onEdit(bookmark);
  });

  // Delete
  card.querySelector('.btn-delete').addEventListener('click', (e) => {
    e.stopPropagation();
    onDelete(bookmark);
  });

  return card;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function displayUrl(url) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
