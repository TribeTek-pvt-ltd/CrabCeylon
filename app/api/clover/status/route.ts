// app/api/clover/status/route.ts
import { NextResponse } from 'next/server';
import { testCloverConnection } from '@/app/lib/clover';

export async function GET() {
  try {
    const status = await testCloverConnection();
    return NextResponse.json(status);
  } catch (error: any) {
    return NextResponse.json(
      { connected: false, error: error.message },
      { status: 500 }
    );
  }
}

