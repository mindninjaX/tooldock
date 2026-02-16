// Modal — add / edit bookmark form

import { getCategories } from '../data/store.js';

export function openModal({ bookmark = null, onSave }) {
  const isEdit = !!bookmark;
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  const categories = getCategories().map((c) => c.name);

  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-labelledby="modal-title">
      <div class="modal-header">
        <h2 id="modal-title">${isEdit ? 'Edit Bookmark' : 'Add Bookmark'}</h2>
        <button class="btn-icon modal-close" aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <form class="modal-form" autocomplete="off">
        <div class="form-group">
          <label for="bm-name">Name <span class="required">*</span></label>
          <input id="bm-name" type="text" placeholder="e.g. Figma" required value="${isEdit ? escapeAttr(bookmark.name) : ''}" />
        </div>
        <div class="form-group">
          <label for="bm-url">URL <span class="required">*</span></label>
          <input id="bm-url" type="text" placeholder="e.g. figma.com" required value="${isEdit ? escapeAttr(bookmark.url) : ''}" />
        </div>
        <div class="form-group">
          <label for="bm-category">Category</label>
          <input id="bm-category" type="text" placeholder="e.g. Design" list="category-list" value="${isEdit ? escapeAttr(bookmark.category) : ''}" />
          <datalist id="category-list">
            ${categories.map((c) => `<option value="${escapeAttr(c)}">`).join('')}
          </datalist>
        </div>
        <div class="form-group">
          <label for="bm-desc">Description</label>
          <textarea id="bm-desc" rows="2" placeholder="What's this tool for?">${isEdit ? escapeHtml(bookmark.description) : ''}</textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Add Bookmark'}</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(overlay);
  // Trigger entrance animation
  requestAnimationFrame(() => overlay.classList.add('visible'));

  const form = overlay.querySelector('.modal-form');
  const nameInput = overlay.querySelector('#bm-name');
  nameInput.focus();

  function close() {
    overlay.classList.remove('visible');
    overlay.addEventListener('transitionend', () => overlay.remove(), { once: true });
    // Fallback removal
    setTimeout(() => overlay.remove(), 350);
  }

  overlay.querySelector('.modal-close').addEventListener('click', close);
  overlay.querySelector('.modal-cancel').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: nameInput.value,
      url: overlay.querySelector('#bm-url').value,
      category: overlay.querySelector('#bm-category').value,
      description: overlay.querySelector('#bm-desc').value,
    };
    onSave(data, bookmark);
    close();
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function escapeAttr(str) {
  return (str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
