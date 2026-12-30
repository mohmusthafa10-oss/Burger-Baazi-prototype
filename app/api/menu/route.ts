import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createMenuItem, getAllMenuItems } from '@/lib/db';
import type { MenuItemInput } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function validateMenuItemBody(body: unknown): { data?: MenuItemInput; error?: string } {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const desc = typeof raw.desc === 'string' ? raw.desc.trim() : '';
  const price = typeof raw.price === 'string' ? raw.price.trim() : '';
  const image = typeof raw.image === 'string' ? raw.image.trim() : '';
  const cat = typeof raw.cat === 'string' ? raw.cat.trim() : '';
  const tag = typeof raw.tag === 'string' ? raw.tag.trim() : '';
  const allergens = typeof raw.allergens === 'string' ? raw.allergens.trim() : '';
  const sortOrder =
    typeof raw.sortOrder === 'number'
      ? raw.sortOrder
      : typeof raw.sortOrder === 'string' && raw.sortOrder.trim() !== ''
        ? Number(raw.sortOrder)
        : 0;

  let ingredients: string[] = [];
  if (Array.isArray(raw.ingredients)) {
    ingredients = raw.ingredients
      .filter((item): item is string => typeof item === 'string')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  if (!name) return { error: 'Item name is required.' };
  if (!desc) return { error: 'Description is required.' };
  if (!price) return { error: 'Price is required.' };
  if (!cat) return { error: 'Category is required.' };
  if (!image) return { error: 'Please provide an image URL or upload an image.' };

  return {
    data: {
      name,
      desc,
      price,
      image,
      cat,
      tag,
      allergens,
      ingredients,
      sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
    },
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') ?? undefined;
    const items = getAllMenuItems(category);
    return NextResponse.json({ items });
  } catch (err) {
    console.error('GET /api/menu failed:', err);
    return NextResponse.json({ error: 'Failed to load menu items.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => null);
    const { data, error } = validateMenuItemBody(body);
    if (error || !data) {
      return NextResponse.json({ error: error ?? 'Invalid item data.' }, { status: 400 });
    }

    const item = createMenuItem(data);
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error('POST /api/menu failed:', err);
    return NextResponse.json({ error: 'Failed to create menu item.' }, { status: 500 });
  }
}
