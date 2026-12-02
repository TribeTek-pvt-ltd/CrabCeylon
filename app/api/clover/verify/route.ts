// app/api/clover/verify/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getCloverCheckoutStatus } from '@/app/lib/clover';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const checkoutId = searchParams.get('checkoutId');

    if (!checkoutId) {
      return NextResponse.json(
        { success: false, error: 'Missing checkoutId parameter' },
        { status: 400 }
      );
    }

    const checkoutDetails = await getCloverCheckoutStatus(checkoutId);
    return NextResponse.json({ success: true, checkout: checkoutDetails });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

