// ToolDock — Main Entry Point

import './styles/index.css';
import { getBookmarks, addBookmark, updateBookmark, deleteBookmark, getCategories } from './data/store.js';
import { renderBookmarkGrid } from './components/BookmarkGrid.js';
import { renderSidebar } from './components/Sidebar.js';
import { renderSearchBar, filterBookmarks } from './components/SearchBar.js';
import { openModal } from './components/Modal.js';

// ── App State ──
let activeCategory = null;
let searchQuery = '';

// ── DOM Refs ──
const sidebarEl = document.getElementById('sidebar');
const searchContainerEl = document.getElementById('search-container');
const contentAreaEl = document.getElementById('content-area');
const addBtn = document.getElementById('add-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');

// ── Render Pipeline ──
function render() {
  let bookmarks = getBookmarks();

  // Category filter
  if (activeCategory) {
    bookmarks = bookmarks.filter((b) => b.category === activeCategory);
  }

  // Search filter
  if (searchQuery) {
    bookmarks = filterBookmarks(bookmarks, searchQuery);
  }

  // Sidebar
  renderSidebar(sidebarEl, getCategories(), activeCategory, (cat) => {
    activeCategory = cat;
    render();
    // Close mobile sidebar
    sidebarEl.classList.remove('open');
  });

  // Grid
  renderBookmarkGrid(contentAreaEl, bookmarks, {
    onEdit: (bookmark) => {
      openModal({
        bookmark,
        onSave: (data) => {
          updateBookmark(bookmark.id, data);
          render();
        },
      });
    },
    onDelete: (bookmark) => {
      showDeleteConfirm(bookmark);
    },
  });
}

// ── Delete Confirmation ──
function showDeleteConfirm(bookmark) {
  // Remove any existing toast
  document.querySelectorAll('.delete-toast').forEach((t) => t.remove());

  const toast = document.createElement('div');
  toast.className = 'delete-toast';
  toast.innerHTML = `
    <span class="delete-toast-msg">Delete <strong>${escapeHtml(bookmark.name)}</strong>?</span>
    <button class="btn-danger">Delete</button>
    <button class="btn-cancel">Cancel</button>
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('visible'));

  const autoHide = setTimeout(() => removeToast(), 5000);

  function removeToast() {
    clearTimeout(autoHide);
    toast.classList.remove('visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    setTimeout(() => toast.remove(), 400);
  }

  toast.querySelector('.btn-danger').addEventListener('click', () => {
    deleteBookmark(bookmark.id);
    removeToast();
    render();
  });
  toast.querySelector('.btn-cancel').addEventListener('click', removeToast);
}

// ── Events ──
addBtn.addEventListener('click', () => {
  openModal({
    onSave: (data) => {
      addBookmark(data);
      render();
    },
  });
});

mobileMenuBtn.addEventListener('click', () => {
  sidebarEl.classList.toggle('open');
});

// Close sidebar on outside click (mobile)
document.addEventListener('click', (e) => {
  if (
    sidebarEl.classList.contains('open') &&
    !sidebarEl.contains(e.target) &&
    !mobileMenuBtn.contains(e.target)
  ) {
    sidebarEl.classList.remove('open');
  }
});

// ── Search ──
renderSearchBar(searchContainerEl, (query) => {
  searchQuery = query;
  render();
});

// ── Init ──
render();

// ── Helpers ──
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
