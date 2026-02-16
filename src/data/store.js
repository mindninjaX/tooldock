// ToolDock — Data Store
// localStorage-backed CRUD. Swap this module for a DB later.

const STORAGE_KEY = 'tooldock_bookmarks';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function getBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persist(bookmarks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
}

export function addBookmark({ name, url, category = 'Uncategorized', description = '' }) {
  const bookmarks = getBookmarks();
  const favicon = getFaviconUrl(url);
  const bookmark = {
    id: generateId(),
    name: name.trim(),
    url: normalizeUrl(url.trim()),
    category: category.trim() || 'Uncategorized',
    description: description.trim(),
    favicon,
    createdAt: new Date().toISOString(),
  };
  bookmarks.unshift(bookmark);
  persist(bookmarks);
  return bookmark;
}

export function updateBookmark(id, data) {
  const bookmarks = getBookmarks();
  const idx = bookmarks.findIndex((b) => b.id === id);
  if (idx === -1) return null;

  if (data.url) {
    data.url = normalizeUrl(data.url.trim());
    data.favicon = getFaviconUrl(data.url);
  }
  if (data.name) data.name = data.name.trim();
  if (data.category !== undefined) data.category = (data.category || '').trim() || 'Uncategorized';
  if (data.description !== undefined) data.description = (data.description || '').trim();

  bookmarks[idx] = { ...bookmarks[idx], ...data };
  persist(bookmarks);
  return bookmarks[idx];
}

export function deleteBookmark(id) {
  const bookmarks = getBookmarks().filter((b) => b.id !== id);
  persist(bookmarks);
}

export function getCategories() {
  const bookmarks = getBookmarks();
  const map = {};
  bookmarks.forEach((b) => {
    map[b.category] = (map[b.category] || 0) + 1;
  });
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));
}

export function getFaviconUrl(url) {
  try {
    const { hostname } = new URL(normalizeUrl(url));
    return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
  } catch {
    return null;
  }
}

function normalizeUrl(url) {
  if (!/^https?:\/\//i.test(url)) {
    return 'https://' + url;
  }
  return url;
}
