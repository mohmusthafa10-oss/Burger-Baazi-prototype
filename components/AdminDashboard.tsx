'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { MenuItem } from '@/lib/types';

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialItems: MenuItem[];
}

interface FormState {
  name: string;
  desc: string;
  price: string;
  cat: string;
  customCat: string;
  tag: string;
  image: string;
  ingredientsText: string;
  allergens: string;
  sortOrder: string;
}

const DEFAULT_CATEGORIES = ['Burgers', 'Sides', 'Drinks'];

function emptyForm(nextSortOrder: number): FormState {
  return {
    name: '',
    desc: '',
    price: '₹',
    cat: 'Burgers',
    customCat: '',
    tag: '',
    image: '',
    ingredientsText: '',
    allergens: '',
    sortOrder: String(nextSortOrder),
  };
}

function itemToForm(item: MenuItem): FormState {
  const isPreset = DEFAULT_CATEGORIES.includes(item.cat);
  return {
    name: item.name,
    desc: item.desc,
    price: item.price,
    cat: isPreset ? item.cat : '__custom__',
    customCat: isPreset ? '' : item.cat,
    tag: item.tag,
    image: item.image,
    ingredientsText: item.ingredients.join('\n'),
    allergens: item.allergens,
    sortOrder: String(item.sortOrder),
  };
}

export default function AdminDashboard({
  initialAuthenticated,
  initialItems,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [items, setItems] = useState<MenuItem[]>(initialItems);

  // Login state
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Filter state
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Toast state
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; message: string } | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<FormState>(() => emptyForm(1));
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (type: 'ok' | 'err', message: string) => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  const loadItems = async () => {
    const res = await fetch('/api/menu', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load menu items.');
    const data = (await res.json()) as { items: MenuItem[] };
    setItems(data.items);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setLoginError(data.error ?? 'Invalid password.');
        return;
      }
      setPassword('');
      setAuthenticated(true);
      await loadItems();
    } catch {
      setLoginError('Network error. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setAuthenticated(false);
    setModalOpen(false);
    setDeleteTarget(null);
  };

  const categories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    for (const item of items) {
      if (item.cat.trim()) set.add(item.cat.trim());
    }
    return ['All', ...Array.from(set)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== 'All' && item.cat !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q)
      );
    });
  }, [items, search, categoryFilter]);

  const openAddModal = () => {
    const maxOrder = items.reduce((max, item) => Math.max(max, item.sortOrder), 0);
    setEditingItem(null);
    setForm(emptyForm(maxOrder + 1));
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setForm(itemToForm(item));
    setFormError('');
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving || uploading) return;
    setModalOpen(false);
    setEditingItem(null);
    setFormError('');
  };

  const handleImageUpload = async (file: File) => {
    setFormError('');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setFormError(data.error ?? 'Failed to upload image.');
        return;
      }
      setForm((prev) => ({ ...prev, image: data.url! }));
      showToast('ok', 'Image uploaded.');
    } catch {
      setFormError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const resolvedCat = form.cat === '__custom__' ? form.customCat.trim() : form.cat.trim();
    if (!form.name.trim()) return setFormError('Item name is required.');
    if (!form.desc.trim()) return setFormError('Description is required.');
    if (!form.price.trim()) return setFormError('Price is required.');
    if (!resolvedCat) return setFormError('Category is required.');
    if (!form.image.trim()) return setFormError('Upload an image or paste an image URL.');

    const ingredients = form.ingredientsText
      .split(/\n|,/)
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      name: form.name.trim(),
      desc: form.desc.trim(),
      price: form.price.trim(),
      cat: resolvedCat,
      tag: form.tag.trim(),
      image: form.image.trim(),
      ingredients,
      allergens: form.allergens.trim(),
      sortOrder: Number(form.sortOrder) || 0,
    };

    setSaving(true);
    try {
      const url = editingItem ? `/api/menu/${editingItem.id}` : '/api/menu';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        if (res.status === 401) {
          setAuthenticated(false);
          setModalOpen(false);
          return;
        }
        setFormError(data.error ?? 'Failed to save menu item.');
        return;
      }

      await loadItems();
      setModalOpen(false);
      setEditingItem(null);
      showToast('ok', editingItem ? 'Menu item updated.' : 'New item added to menu.');
    } catch {
      setFormError('Network error while saving.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/menu/${deleteTarget.id}`, { method: 'DELETE' });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        if (res.status === 401) {
          setAuthenticated(false);
          setDeleteTarget(null);
          return;
        }
        showToast('err', data.error ?? 'Failed to delete item.');
        return;
      }
      await loadItems();
      showToast('ok', `Removed "${deleteTarget.name}".`);
      setDeleteTarget(null);
    } catch {
      showToast('err', 'Network error while deleting.');
    } finally {
      setDeleting(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="admin-shell admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <Image
              src="/images/burger-baazi-logo.png"
              alt="Burger Baazi"
              width={56}
              height={56}
            />
          </div>
          <h1>Admin Portal</h1>
          <p className="admin-login-sub">Sign in to manage the Burger Baazi menu</p>

          <form onSubmit={handleLogin} className="admin-login-form">
            <label htmlFor="admin-password">Admin Password</label>
            <div className="admin-password-wrap">
              <Lock size={16} className="admin-input-icon" aria-hidden="true" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
                required
                autoFocus
              />
              <button
                type="button"
                className="admin-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {loginError && (
              <p className="admin-error" role="alert">
                {loginError}
              </p>
            )}

            <button type="submit" className="admin-btn admin-btn-primary admin-btn-full" disabled={loggingIn}>
              {loggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <Link href="/" className="admin-back-link">
            ← Back to website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-brand">
          <Link href="/" className="admin-logo-pill" aria-label="Go to homepage">
            <Image src="/images/burger-baazi-logo.png" alt="Burger Baazi" width={34} height={34} />
          </Link>
          <div>
            <strong>Burger Baazi Admin</strong>
            <span>Menu Management · SQLite</span>
          </div>
        </div>
        <div className="admin-topbar-actions">
          <Link href="/menu" target="_blank" className="admin-btn admin-btn-ghost">
            View Menu <ArrowUpRight size={15} />
          </Link>
          <button type="button" onClick={handleLogout} className="admin-btn admin-btn-ghost">
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </header>

      <div className="admin-container">
        <div className="admin-header-row">
          <div>
            <h1>Menu Items</h1>
            <p>
              {items.length} {items.length === 1 ? 'item' : 'items'} stored locally in SQLite
            </p>
          </div>
          <button type="button" onClick={openAddModal} className="admin-btn admin-btn-primary">
            <Plus size={17} /> Add New Item
          </button>
        </div>

        <div className="admin-stats">
          {categories.slice(1).map((cat) => {
            const count = items.filter((i) => i.cat === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`admin-stat-card${categoryFilter === cat ? ' is-active' : ''}`}
                onClick={() => setCategoryFilter((prev) => (prev === cat ? 'All' : cat))}
              >
                <span>{cat}</span>
                <strong>{count}</strong>
              </button>
            );
          })}
        </div>

        <div className="admin-toolbar">
          <div className="admin-search-wrap">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items by name, tag, or description..."
              aria-label="Search menu items"
            />
          </div>
          <div className="admin-filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`admin-pill${categoryFilter === cat ? ' active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="admin-empty">
            <p>No menu items match your current filter.</p>
            <button type="button" onClick={openAddModal} className="admin-btn admin-btn-primary">
              <Plus size={16} /> Add Item
            </button>
          </div>
        ) : (
          <div className="admin-grid">
            {filteredItems.map((item) => (
              <article key={item.id} className="admin-item-card">
                <div className="admin-item-media">
                  <img src={item.image} alt={item.name} />
                  {item.tag && <span className="admin-item-tag">{item.tag}</span>}
                  <span className="admin-item-cat">{item.cat}</span>
                </div>
                <div className="admin-item-body">
                  <div className="admin-item-head">
                    <h3>{item.name}</h3>
                    <strong>{item.price}</strong>
                  </div>
                  <p>{item.desc}</p>
                  <div className="admin-item-meta">
                    <span>Order #{item.sortOrder}</span>
                    {item.ingredients.length > 0 && (
                      <span>{item.ingredients.length} ingredients</span>
                    )}
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="admin-btn admin-btn-soft"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="admin-btn admin-btn-danger-soft"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Item Modal */}
      {modalOpen && (
        <div
          className="admin-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-modal-title"
          >
            <div className="admin-modal-head">
              <h2 id="admin-modal-title">
                {editingItem ? `Edit ${editingItem.name}` : 'Add New Menu Item'}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="admin-icon-close"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="admin-form">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label htmlFor="item-name">Item Name *</label>
                  <input
                    id="item-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Double Smash Baazi"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="item-price">Price *</label>
                  <input
                    id="item-price"
                    type="text"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    placeholder="e.g. ₹249"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="item-cat">Category *</label>
                  <select
                    id="item-cat"
                    value={form.cat}
                    onChange={(e) => setForm((f) => ({ ...f, cat: e.target.value }))}
                  >
                    {DEFAULT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                    <option value="__custom__">+ Custom category</option>
                  </select>
                </div>

                {form.cat === '__custom__' ? (
                  <div className="admin-field">
                    <label htmlFor="item-custom-cat">Custom Category *</label>
                    <input
                      id="item-custom-cat"
                      type="text"
                      value={form.customCat}
                      onChange={(e) => setForm((f) => ({ ...f, customCat: e.target.value }))}
                      placeholder="e.g. Combos"
                      required
                    />
                  </div>
                ) : (
                  <div className="admin-field">
                    <label htmlFor="item-tag">Badge Tag</label>
                    <input
                      id="item-tag"
                      type="text"
                      value={form.tag}
                      onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
                      placeholder="e.g. BEST SELLER"
                    />
                  </div>
                )}

                {form.cat === '__custom__' && (
                  <div className="admin-field">
                    <label htmlFor="item-tag">Badge Tag</label>
                    <input
                      id="item-tag"
                      type="text"
                      value={form.tag}
                      onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
                      placeholder="e.g. BEST SELLER"
                    />
                  </div>
                )}

                <div className="admin-field">
                  <label htmlFor="item-order">Display Order</label>
                  <input
                    id="item-order"
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))}
                  />
                </div>
              </div>

              <div className="admin-field">
                <label htmlFor="item-desc">Description *</label>
                <textarea
                  id="item-desc"
                  rows={2}
                  value={form.desc}
                  onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
                  placeholder="Short appetizing description shown on the menu card"
                  required
                />
              </div>

              <div className="admin-field">
                <label>Item Image *</label>
                <div className="admin-image-box">
                  <div className="admin-image-preview">
                    {form.image ? (
                      <img src={form.image} alt="Preview" />
                    ) : (
                      <div className="admin-image-placeholder">
                        <ImagePlus size={26} />
                        <span>No image yet</span>
                      </div>
                    )}
                  </div>
                  <div className="admin-image-controls">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="admin-file-hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleImageUpload(file);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="admin-btn admin-btn-soft"
                      disabled={uploading}
                    >
                      <Upload size={15} /> {uploading ? 'Uploading...' : 'Upload Image File'}
                    </button>
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                      placeholder="Or paste image URL (https://... or /uploads/...)"
                      aria-label="Image URL"
                    />
                    <small>JPG, PNG, WebP, or GIF up to 5 MB</small>
                  </div>
                </div>
              </div>

              <div className="admin-field">
                <label htmlFor="item-ingredients">Ingredients (one per line or comma-separated)</label>
                <textarea
                  id="item-ingredients"
                  rows={3}
                  value={form.ingredientsText}
                  onChange={(e) => setForm((f) => ({ ...f, ingredientsText: e.target.value }))}
                  placeholder={'Toasted brioche bun\nDouble smash beef patties\nAged cheddar cheese'}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="item-allergens">Allergens</label>
                <input
                  id="item-allergens"
                  type="text"
                  value={form.allergens}
                  onChange={(e) => setForm((f) => ({ ...f, allergens: e.target.value }))}
                  placeholder="e.g. Contains gluten, dairy, sesame"
                />
              </div>

              {formError && (
                <p className="admin-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="admin-modal-foot">
                <button
                  type="button"
                  onClick={closeModal}
                  className="admin-btn admin-btn-ghost-dark"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn-primary"
                  disabled={saving || uploading}
                >
                  {saving ? 'Saving...' : editingItem ? 'Save Changes' : 'Add to Menu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="admin-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeleteTarget(null);
          }}
        >
          <div className="admin-modal admin-modal-sm" role="alertdialog" aria-modal="true">
            <h2>Delete &ldquo;{deleteTarget.name}&rdquo;?</h2>
            <p className="admin-confirm-copy">
              This will permanently remove the item from the SQLite menu database and the public
              menu page.
            </p>
            <div className="admin-modal-foot">
              <button
                type="button"
                className="admin-btn admin-btn-ghost-dark"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Item'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`admin-toast admin-toast-${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </div>
  );
}
