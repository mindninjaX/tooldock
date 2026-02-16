// SearchBar — real-time fuzzy filter

export function renderSearchBar(container, onSearch) {
  container.innerHTML = `
    <div class="search-wrapper">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input class="search-input" type="text" placeholder="Search bookmarks…" aria-label="Search bookmarks" />
    </div>
  `;

  const input = container.querySelector('.search-input');
  let debounceTimer;
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      onSearch(input.value.trim().toLowerCase());
    }, 150);
  });
}

export function filterBookmarks(bookmarks, query) {
  if (!query) return bookmarks;
  return bookmarks.filter((b) => {
    return (
      b.name.toLowerCase().includes(query) ||
      b.url.toLowerCase().includes(query) ||
      (b.description || '').toLowerCase().includes(query) ||
      b.category.toLowerCase().includes(query)
    );
  });
}
