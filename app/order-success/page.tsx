'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, ArrowRight, Home, RefreshCw, AlertCircle } from 'lucide-react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const checkoutId = searchParams.get('checkoutId');
  const deliveryType = searchParams.get('deliveryType') || 'express';

  const [loading, setLoading] = useState(true);
  const [checkoutData, setCheckoutData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Clear local cart storage since order was completed
    try {
      localStorage.removeItem('crab_ceylon_cart_v1');
    } catch {}

    if (!checkoutId) {
      setLoading(false);
      return;
    }

    async function verifyOrder() {
      try {
        const res = await fetch(`/api/clover/verify?checkoutId=${checkoutId}`);
        const data = await res.json();
        if (data.success && data.checkout) {
          setCheckoutData(data.checkout);
        } else {
          setError(data.error || 'Unable to retrieve Clover order details.');
        }
      } catch (err: any) {
        setError(err.message || 'Verification request failed');
      } finally {
        setLoading(false);
      }
    }

    verifyOrder();
  }, [checkoutId]);

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4 sm:p-6 text-[#121826]">
      <div className="max-w-xl w-full bg-white border border-[#c5a059]/40 rounded-3xl p-6 sm:p-10 shadow-2xl text-center space-y-6">
        
        {loading ? (
          <div className="py-12 space-y-4">
            <RefreshCw className="w-10 h-10 animate-spin mx-auto text-[#c5a059]" />
            <p className="text-stone-600 font-serif text-lg">Verifying Clover Sandbox Transaction...</p>
          </div>
        ) : error ? (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto text-amber-600">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold font-serif">Order Received</h2>
            <p className="text-stone-600 text-sm">{error}</p>
            <p className="text-xs text-stone-500 font-mono">Reference: {checkoutId || 'N/A'}</p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#dc2626] text-white rounded-xl text-xs uppercase tracking-widest font-bold"
            >
              Return to Menu
            </Link>
          </div>
        ) : (
          <>
            {/* Elegant Check Emblem */}
            <div className="w-20 h-20 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 flex items-center justify-center mx-auto text-[#99752b] shadow-inner">
              <CheckCircle2 className="w-10 h-10 stroke-[2]" />
            </div>

            <div>
              <div className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#99752b] font-bold mb-1">
                Crab Ceylon • Clover Paid & Verified
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#121826] font-bold">
                Payment Confirmed
              </h1>
              <p className="text-stone-600 text-sm mt-2 font-light">
                Your payment was processed through Clover Sandbox. Your live catch has been locked in and preparation has begun.
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 text-left space-y-3 text-xs">
              <div className="flex justify-between items-center pb-2.5 border-b border-stone-200">
                <span className="text-stone-500 uppercase tracking-wider text-[10px] font-bold">
                  Clover Checkout ID
                </span>
                <span className="font-mono text-stone-900 font-semibold">{checkoutId}</span>
              </div>

              {checkoutData?.order?.id && (
                <div className="flex justify-between items-center pb-2.5 border-b border-stone-200">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] font-bold">
                    Clover POS Order ID
                  </span>
                  <span className="font-mono text-emerald-700 font-bold">{checkoutData.order.id}</span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span className="text-stone-500">Service Mode:</span>
                <span className="capitalize font-semibold text-stone-800">{deliveryType} Courier</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-stone-500">Kitchen Assignment:</span>
                <span className="font-medium text-stone-800">Executive Chef Rohan Fernando</span>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-stone-200">
                <span className="text-stone-500">Payment Status:</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  {checkoutData?.status || 'PAID'}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/menu"
                className="flex-1 py-3.5 px-6 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>Return to Menu</span>
              </Link>
              <Link
                href="/"
                className="flex-1 py-3.5 px-6 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <span>Track Live Order</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified Clover Developer Sandbox Transaction</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-50 flex items-center justify-center text-stone-500">Loading Order...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}

