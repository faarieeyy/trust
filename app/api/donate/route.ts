import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const amount = Number(body?.amount);

    if (!amount || Number.isNaN(amount) || amount < 100) {
      return NextResponse.json(
        { error: 'Please enter a valid donation amount (minimum ₹100).' },
        { status: 400 }
      );
    }

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json({
        configured: false,
        message:
          'Payment gateway credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured yet.',
      });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // paise
        currency: 'INR',
        receipt: `aashritha_${Date.now()}`,
        notes: {
          programme: String(body?.programme || 'General Welfare'),
          frequency: String(body?.frequency || 'One-time'),
          donorName: String(body?.name || ''),
          pan: String(body?.pan || ''),
        },
      }),
    });

    if (!orderRes.ok) {
      return NextResponse.json(
        { error: 'Unable to initialize payment gateway order.' },
        { status: 502 }
      );
    }

    const order = await orderRes.json();
    return NextResponse.json({
      configured: true,
      keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid donation request.' },
      { status: 400 }
    );
  }
}
