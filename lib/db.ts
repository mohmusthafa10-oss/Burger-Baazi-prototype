import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { MenuItem, MenuItemInput } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'burger-baazi.db');

interface MenuItemRow {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  tag: string;
  category: string;
  ingredients: string;
  allergens: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

const SEED_ITEMS: MenuItemInput[] = [
  {
    name: 'The Baazi Boss',
    desc: 'Double smash patty, cheddar, lettuce, house sauce.',
    price: '₹249',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85',
    tag: 'BEST SELLER',
    cat: 'Burgers',
    ingredients: [
      'Toasted brioche bun',
      'Double smash beef patties',
      'Aged cheddar cheese',
      'Crisp lettuce & tomato',
      'Dill pickles & onion',
      'Signature Baazi sauce',
    ],
    allergens: 'Contains gluten, dairy, sesame',
    sortOrder: 1,
  },
  {
    name: 'Cheese Please',
    desc: 'A classic beefy bite with a serious cheese pull.',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900&q=85',
    tag: 'CHEESY',
    cat: 'Burgers',
    ingredients: [],
    allergens: '',
    sortOrder: 2,
  },
  {
    name: 'Crispy Crunch',
    desc: 'Crispy golden chicken, slaw and pepper mayo.',
    price: '₹219',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=85',
    tag: 'CRUNCH TIME',
    cat: 'Burgers',
    ingredients: [],
    allergens: '',
    sortOrder: 3,
  },
  {
    name: 'Firecracker',
    desc: 'Smoky sauce, jalapeños and a little heat.',
    price: '₹239',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&q=85',
    tag: 'HAS A KICK',
    cat: 'Burgers',
    ingredients: [],
    allergens: '',
    sortOrder: 4,
  },
  {
    name: 'Baazi Fries',
    desc: 'Golden, crispy, perfectly salted.',
    price: '₹99',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85',
    tag: 'SIDE QUEST',
    cat: 'Sides',
    ingredients: [],
    allergens: '',
    sortOrder: 5,
  },
  {
    name: 'Loaded Fries',
    desc: 'Crispy fries, cheese sauce and house seasoning.',
    price: '₹149',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=900&q=85',
    tag: 'FULLY LOADED',
    cat: 'Sides',
    ingredients: [],
    allergens: '',
    sortOrder: 6,
  },
  {
    name: 'Choco Shake',
    desc: 'Thick, cold and chocolate all the way.',
    price: '₹129',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85',
    tag: 'SWEET FINISH',
    cat: 'Drinks',
    ingredients: [],
    allergens: '',
    sortOrder: 7,
  },
  {
    name: 'Blueberry Cooler',
    desc: 'A bright, refreshing sip between bites.',
    price: '₹109',
    image: 'https://images.unsplash.com/photo-1513558161293-c340f1efc8b5?w=900&q=85',
    tag: 'COOL DOWN',
    cat: 'Drinks',
    ingredients: [],
    allergens: '',
    sortOrder: 8,
  },
];

const globalForDb = globalThis as typeof globalThis & { __bbSqliteDb?: DatabaseSync };

function initDb(): DatabaseSync {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);

  db.exec('PRAGMA journal_mode = WAL;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price TEXT NOT NULL,
      image TEXT NOT NULL,
      tag TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Burgers',
      ingredients TEXT NOT NULL DEFAULT '[]',
      allergens TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const countRow = db.prepare('SELECT COUNT(*) as count FROM menu_items').get() as
    | { count: number }
    | undefined;

  if (!countRow || countRow.count === 0) {
    const insert = db.prepare(`
      INSERT INTO menu_items (name, description, price, image, tag, category, ingredients, allergens, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of SEED_ITEMS) {
      insert.run(
        item.name,
        item.desc,
        item.price,
        item.image,
        item.tag ?? '',
        item.cat,
        JSON.stringify(item.ingredients ?? []),
        item.allergens ?? '',
        item.sortOrder ?? 0,
      );
    }
  }

  return db;
}

export function getDb(): DatabaseSync {
  if (!globalForDb.__bbSqliteDb) {
    globalForDb.__bbSqliteDb = initDb();
  }
  return globalForDb.__bbSqliteDb;
}

function mapRow(row: MenuItemRow): MenuItem {
  let ingredients: string[] = [];
  try {
    const parsed = JSON.parse(row.ingredients);
    if (Array.isArray(parsed)) {
      ingredients = parsed.filter((v): v is string => typeof v === 'string' && v.trim().length > 0);
    }
  } catch {
    ingredients = [];
  }

  return {
    id: row.id,
    name: row.name,
    desc: row.description,
    price: row.price,
    image: row.image,
    tag: row.tag,
    cat: row.category,
    ingredients,
    allergens: row.allergens,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function getAllMenuItems(category?: string): MenuItem[] {
  const db = getDb();
  if (category && category !== 'All') {
    const rows = db
      .prepare('SELECT * FROM menu_items WHERE category = ? ORDER BY sort_order ASC, id ASC')
      .all(category) as unknown as MenuItemRow[];
    return rows.map(mapRow);
  }
  const rows = db
    .prepare('SELECT * FROM menu_items ORDER BY sort_order ASC, id ASC')
    .all() as unknown as MenuItemRow[];
  return rows.map(mapRow);
}

export function getMenuItemById(id: number): MenuItem | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM menu_items WHERE id = ?')
    .get(id) as unknown as MenuItemRow | undefined;
  return row ? mapRow(row) : null;
}

export function createMenuItem(input: MenuItemInput): MenuItem {
  const db = getDb();
  const result = db
    .prepare(
      `
      INSERT INTO menu_items (name, description, price, image, tag, category, ingredients, allergens, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    )
    .run(
      input.name.trim(),
      input.desc.trim(),
      input.price.trim(),
      input.image.trim(),
      (input.tag ?? '').trim().toUpperCase(),
      input.cat.trim(),
      JSON.stringify((input.ingredients ?? []).map((s) => s.trim()).filter(Boolean)),
      (input.allergens ?? '').trim(),
      Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : 0,
    );

  const created = getMenuItemById(Number(result.lastInsertRowid));
  if (!created) {
    throw new Error('Failed to retrieve created menu item');
  }
  return created;
}

export function updateMenuItem(id: number, input: MenuItemInput): MenuItem | null {
  const db = getDb();
  const existing = getMenuItemById(id);
  if (!existing) return null;

  db.prepare(
    `
    UPDATE menu_items
    SET name = ?,
        description = ?,
        price = ?,
        image = ?,
        tag = ?,
        category = ?,
        ingredients = ?,
        allergens = ?,
        sort_order = ?,
        updated_at = datetime('now')
    WHERE id = ?
  `,
  ).run(
    input.name.trim(),
    input.desc.trim(),
    input.price.trim(),
    input.image.trim(),
    (input.tag ?? '').trim().toUpperCase(),
    input.cat.trim(),
    JSON.stringify((input.ingredients ?? []).map((s) => s.trim()).filter(Boolean)),
    (input.allergens ?? '').trim(),
    Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : existing.sortOrder,
    id,
  );

  return getMenuItemById(id);
}

export function deleteMenuItem(id: number): boolean {
  const db = getDb();
  const result = db.prepare('DELETE FROM menu_items WHERE id = ?').run(id);
  return Number(result.changes) > 0;
}
