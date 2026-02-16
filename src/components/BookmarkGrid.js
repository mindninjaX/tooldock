// BookmarkGrid — renders the responsive grid of cards + empty state

import { createBookmarkCard } from './BookmarkCard.js';

export function renderBookmarkGrid(container, bookmarks, handlers) {
  container.innerHTML = '';

  if (bookmarks.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <h2 class="empty-title">No bookmarks yet</h2>
        <p class="empty-desc">Click <strong>"+ Add Bookmark"</strong> to save your first tool.</p>
      </div>
    `;
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'bookmark-grid';

  bookmarks.forEach((bookmark) => {
    const card = createBookmarkCard(bookmark, handlers);
    grid.appendChild(card);
  });

  container.appendChild(grid);
}
