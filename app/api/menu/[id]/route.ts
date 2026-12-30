import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { deleteMenuItem, getMenuItemById, updateMenuItem } from '@/lib/db';
import type { MenuItemInput } from '@/lib/types';

export const runtime = 'nodejs';

function parseId(raw: string): number | null {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) return null;
  return num;
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: 'Invalid item ID.' }, { status: 400 });
  }

  const item = getMenuItemById(id);
  if (!item) {
    return NextResponse.json({ error: 'Menu item not found.' }, { status: 404 });
  }

  return NextResponse.json({ item });
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: 'Invalid item ID.' }, { status: 400 });
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const desc = typeof body.desc === 'string' ? body.desc.trim() : '';
    const price = typeof body.price === 'string' ? body.price.trim() : '';
    const image = typeof body.image === 'string' ? body.image.trim() : '';
    const cat = typeof body.cat === 'string' ? body.cat.trim() : '';
    const tag = typeof body.tag === 'string' ? body.tag.trim() : '';
    const allergens = typeof body.allergens === 'string' ? body.allergens.trim() : '';
    const sortOrder =
      typeof body.sortOrder === 'number'
        ? body.sortOrder
        : typeof body.sortOrder === 'string' && body.sortOrder.trim() !== ''
          ? Number(body.sortOrder)
          : 0;

    const ingredients = Array.isArray(body.ingredients)
      ? body.ingredients
          .filter((item): item is string => typeof item === 'string')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    if (!name || !desc || !price || !cat || !image) {
      return NextResponse.json(
        { error: 'Name, description, price, category, and image are required.' },
        { status: 400 },
      );
    }

    const payload: MenuItemInput = {
      name,
      desc,
      price,
      image,
      cat,
      tag,
      allergens,
      ingredients,
      sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
    };

    const updated = updateMenuItem(id, payload);
    if (!updated) {
      return NextResponse.json({ error: 'Menu item not found.' }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error('PUT /api/menu/[id] failed:', err);
    return NextResponse.json({ error: 'Failed to update menu item.' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: 'Invalid item ID.' }, { status: 400 });
  }

  try {
    const deleted = deleteMenuItem(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Menu item not found.' }, { status: 404 });
    }
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error('DELETE /api/menu/[id] failed:', err);
    return NextResponse.json({ error: 'Failed to delete menu item.' }, { status: 500 });
  }
}
