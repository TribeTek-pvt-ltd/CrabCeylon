// app/lib/clover.ts

export const CLOVER_BASE_URLS = {
  sandbox: 'https://apisandbox.dev.clover.com',
  production: 'https://api.clover.com',
  eu: 'https://api.eu.clover.com',
};

export type CloverEnv = keyof typeof CLOVER_BASE_URLS;

export interface CloverConfig {
  environment: CloverEnv;
  merchantId: string;
  apiKey: string;
  appUrl: string;
}

export function getCloverConfig(): CloverConfig {
  const envRaw = (process.env.CLOVER_ENVIRONMENT || 'sandbox').toLowerCase();
  const environment: CloverEnv =
    envRaw === 'production' || envRaw === 'eu' ? envRaw : 'sandbox';

  return {
    environment,
    merchantId: process.env.CLOVER_MERCHANT_ID?.trim() || '',
    apiKey: process.env.CLOVER_API_KEY?.trim() || '',
    appUrl: process.env.NEXT_PUBLIC_APP_URL?.trim() || 'http://localhost:3000',
  };
}

export function getCloverHeaders(config = getCloverConfig()) {
  if (!config.apiKey) {
    throw new Error('CLOVER_API_KEY is not defined in environment variables.');
  }
  if (!config.merchantId) {
    throw new Error('CLOVER_MERCHANT_ID is not defined in environment variables.');
  }

  return {
    Authorization: `Bearer ${config.apiKey}`,
    'X-Clover-Merchant-Id': config.merchantId,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
}

/**
 * 1. Health check & credentials validation
 */
export async function testCloverConnection() {
  const config = getCloverConfig();
  if (!config.apiKey || !config.merchantId) {
    return {
      connected: false,
      message: 'Clover credentials not configured. Please add CLOVER_MERCHANT_ID and CLOVER_API_KEY to .env.local',
      environment: config.environment,
    };
  }

  const baseUrl = CLOVER_BASE_URLS[config.environment];
  try {
    const res = await fetch(`${baseUrl}/v3/merchants/${config.merchantId}`, {
      headers: getCloverHeaders(config),
      cache: 'no-store',
    });

    if (!res.ok) {
      const err = await res.text();
      return {
        connected: false,
        status: res.status,
        message: `Clover responded with error: ${err}`,
        environment: config.environment,
        merchantId: config.merchantId,
      };
    }

    const merchant = await res.json();
    return {
      connected: true,
      merchantId: merchant.id,
      name: merchant.name,
      currency: merchant.currency,
      environment: config.environment,
      ownerEmail: merchant.ownerEmail || null,
    };
  } catch (error: any) {
    return {
      connected: false,
      message: error.message || 'Unknown network error connecting to Clover Sandbox',
      environment: config.environment,
    };
  }
}

/**
 * 2. Fetch live menu / inventory items from Clover POS
 */
export async function fetchCloverInventory() {
  const config = getCloverConfig();
  const baseUrl = CLOVER_BASE_URLS[config.environment];

  const url = `${baseUrl}/v3/merchants/${config.merchantId}/items?expand=categories,modifierGroups.modifiers,tags`;
  const res = await fetch(url, {
    headers: getCloverHeaders(config),
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch inventory from Clover (${res.status}): ${text}`);
  }

  const data = await res.json();
  const rawItems = data.elements || [];

  return rawItems
    .filter((item: any) => !item.hidden)
    .map((item: any) => {
      const categoryName = item.categories?.elements?.[0]?.name?.toLowerCase() || 'specialty';
      const modifiers = item.modifierGroups?.elements?.flatMap((group: any) =>
        group.modifiers?.elements?.map((m: any) => m.name) || []
      ) || [];

      return {
        id: item.id,
        title: item.name,
        category: categoryName,
        price: (item.price || 0) / 100, // Clover prices in cents
        description: item.description || 'Authentic Sri Lankan preparation.',
        image: '/images/hero-crab.jpg',
        rating: 4.95,
        reviewsCount: 120,
        spiceLevels: modifiers.length > 0 ? modifiers : ['Mild', 'Medium', 'Hot', 'Deviled'],
        cloverData: {
          code: item.code || null,
          sku: item.sku || null,
          cost: item.cost ? item.cost / 100 : null,
        },
      };
    });
}

/**
 * 3. Option B: Create Clover Hosted Checkout Session
 * Customers pay online securely via Clover-hosted payment screen.
 */
export interface CheckoutLineItemInput {
  name: string;
  price: number; // in dollars (e.g. 44.99)
  quantity: number;
  note?: string;
}

export interface CreateHostedCheckoutParams {
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  deliveryType: 'express' | 'pickup' | 'dinein';
  deliveryAddress?: string;
  items: CheckoutLineItemInput[];
  deliveryFee?: number;
  discountAmount?: number;
}

export async function createCloverHostedCheckout(params: CreateHostedCheckoutParams) {
  const config = getCloverConfig();
  const baseUrl = CLOVER_BASE_URLS[config.environment];

  // Clover line items format (prices must be integers in cents)
  const lineItems: any[] = params.items.map((it) => ({
    name: it.name,
    price: Math.round(it.price * 100),
    unitQty: it.quantity,
    note: it.note || undefined,
  }));

  // Add delivery fee if applicable
  if (params.deliveryFee && params.deliveryFee > 0) {
    lineItems.push({
      name: `Delivery Fee (${params.deliveryType})`,
      price: Math.round(params.deliveryFee * 100),
      unitQty: 1,
    });
  }

  // Handle discount if applicable
  if (params.discountAmount && params.discountAmount > 0) {
    lineItems.push({
      name: 'Promotional VIP Privilege Discount',
      price: -Math.round(params.discountAmount * 100),
      unitQty: 1,
    });
  }

  // Split name for Clover customer model
  const nameParts = (params.customerName || 'Guest Patron').trim().split(' ');
  const firstName = nameParts[0] || 'Guest';
  const lastName = nameParts.slice(1).join(' ') || 'Patron';

  const checkoutPayload = {
    customer: {
      firstName,
      lastName,
      email: params.customerEmail || 'patron@crabceylon.com',
      phoneNumber: params.customerPhone || undefined,
    },
    shoppingCart: {
      lineItems,
    },
    redirectUrls: {
      success: `${config.appUrl}/order-success?checkoutId={CHECKOUT_ID}&deliveryType=${encodeURIComponent(
        params.deliveryType
      )}&phone=${encodeURIComponent(params.customerPhone || '')}`,
      cancel: `${config.appUrl}/menu`,
      failure: `${config.appUrl}/order-failed`,
    },
  };

  const checkoutEndpoint = `${baseUrl}/invoicingcheckoutservice/v1/checkouts`;

  const res = await fetch(checkoutEndpoint, {
    method: 'POST',
    headers: getCloverHeaders(config),
    body: JSON.stringify(checkoutPayload),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`Clover Hosted Checkout Error (${res.status}): ${errorBody}`);
  }

  const checkoutResult = await res.json();

  return {
    success: true,
    checkoutId: checkoutResult.id,
    checkoutUrl: checkoutResult.href,
    status: checkoutResult.status,
  };
}

/**
 * 4. Verify Checkout Session Status
 */
export async function getCloverCheckoutStatus(checkoutId: string) {
  const config = getCloverConfig();
  const baseUrl = CLOVER_BASE_URLS[config.environment];

  const endpoint = `${baseUrl}/invoicingcheckoutservice/v1/checkouts/${checkoutId}`;
  const res = await fetch(endpoint, {
    headers: getCloverHeaders(config),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`Failed to verify Clover checkout (${res.status}): ${errorBody}`);
  }

  return res.json();
}

