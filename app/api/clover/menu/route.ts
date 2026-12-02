// app/api/clover/menu/route.ts
import { NextResponse } from 'next/server';
import { fetchCloverInventory } from '@/app/lib/clover';
import { MENU_ITEMS } from '@/app/data/restaurantData';

export async function GET() {
  try {
    const cloverItems = await fetchCloverInventory();

    // If Clover merchant has inventory items, return them.
    // Otherwise fallback to curated restaurant data for smooth dev experience.
    return NextResponse.json({
      success: true,
      source: cloverItems.length > 0 ? 'clover_sandbox' : 'fallback_curated',
      count: cloverItems.length > 0 ? cloverItems.length : MENU_ITEMS.length,
      items: cloverItems.length > 0 ? cloverItems : MENU_ITEMS,
    });
  } catch (error: any) {
    // If credentials aren't configured yet or connection fails, return fallback with notice
    return NextResponse.json({
      success: false,
      source: 'fallback_curated',
      error: error.message,
      items: MENU_ITEMS,
    });
  }
}

