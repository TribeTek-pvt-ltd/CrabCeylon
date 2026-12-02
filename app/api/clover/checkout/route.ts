// app/api/clover/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createCloverHostedCheckout } from '@/app/lib/clover';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      customerName,
      customerEmail,
      customerPhone,
      deliveryType,
      deliveryAddress,
      cartItems,
      deliveryFee,
      discountAmount,
    } = body;

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Shopping cart is empty.' },
        { status: 400 }
      );
    }

    // Map cart items into line items for Clover
    const formattedLineItems = cartItems.map((c: any) => {
      const details = [
        c.selectedSize?.name ? `Size: ${c.selectedSize.name}` : null,
        c.selectedSpice ? `Spice: ${c.selectedSpice}` : null,
        c.selectedPrep ? `Prep: ${c.selectedPrep}` : null,
        c.specialInstructions ? `Note: ${c.specialInstructions}` : null,
      ]
        .filter(Boolean)
        .join(' | ');

      return {
        name: c.item?.title || 'Custom Item',
        price: c.itemTotalPrice / (c.quantity || 1), // price per unit
        quantity: c.quantity || 1,
        note: details || undefined,
      };
    });

    const result = await createCloverHostedCheckout({
      customerName: customerName || 'Patron Guest',
      customerEmail: customerEmail || 'guest@crabceylon.com',
      customerPhone: customerPhone || '+1 (416) 555-0182',
      deliveryType: deliveryType || 'express',
      deliveryAddress: deliveryAddress || '',
      items: formattedLineItems,
      deliveryFee: deliveryFee || 0,
      discountAmount: discountAmount || 0,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Clover checkout error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Clover checkout initialization failed' },
      { status: 500 }
    );
  }
}

