import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { initializePayment } from "@/lib/paystack/initialize";
import { COMMISSION_RATE, DELIVERY_FEE } from "@/lib/utils/constants";
import { formatOrderNumber } from "@/lib/utils/formatDate";

export async function GET(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const searchParams = request.nextUrl.searchParams;
  const commissions = searchParams.get("commissions");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (commissions) {
    const { data: commData } = await supabase
      .from("commissions")
      .select("*, order:orders(*)")
      .eq("creator_id", user.id)
      .order("created_at", { ascending: false });

    return NextResponse.json({ data: commData || [] });
  }

  const { data: ordersData, error: ordersError } = await supabase
    .from("orders")
    .select("*, product:products(*)")
    .eq("buyer_id", user.id)
    .order("created_at", { ascending: false });

  if (ordersError) {
    return NextResponse.json({ error: ordersError.message }, { status: 500 });
  }

  return NextResponse.json({ data: ordersData || [] });
}

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { items, shipping_address } = body;

  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  let grandTotal = 0;
  const orderItems = [];

  for (const item of items) {
    const { data: product } = await supabase
      .from("products")
      .select("*, vendor:vendors(*)")
      .eq("id", item.product_id)
      .single();

    if (!product) {
      return NextResponse.json(
        { error: `Product ${item.product_id} not found` },
        { status: 404 }
      );
    }

    if (product.inventory_count < item.quantity) {
      return NextResponse.json(
        { error: `${product.title} is out of stock` },
        { status: 400 }
      );
    }

    const totalAmount = product.price * item.quantity;
    const commissionAmount = item.creator_id
      ? totalAmount * COMMISSION_RATE
      : 0;
    const itemGrandTotal = totalAmount + DELIVERY_FEE;

    grandTotal += itemGrandTotal;

    orderItems.push({
      product,
      quantity: item.quantity,
      unit_price: product.price,
      total_amount: totalAmount,
      delivery_fee: DELIVERY_FEE,
      grand_total: itemGrandTotal,
      creator_id: item.creator_id || null,
      commission_amount: commissionAmount,
    });
  }

  const { count } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true });

  const orderNumber = formatOrderNumber((count || 0) + 1);

  const orders = [];
  for (const item of orderItems) {
    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        buyer_id: user.id,
        vendor_id: item.product.vendor_id,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_amount: item.total_amount,
        delivery_fee: item.delivery_fee,
        grand_total: item.grand_total,
        status: "pending",
        creator_id: item.creator_id,
        commission_amount: item.commission_amount,
        shipping_address,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    orders.push(order);
  }

  const paymentResponse = await initializePayment({
    email: user.email!,
    amount: grandTotal * 100,
    metadata: {
      order_id: orders[0].id,
      cart_items: items,
    },
    callback_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/orders`,
  });

  if (!paymentResponse.status) {
    return NextResponse.json(
      { error: "Failed to initialize payment" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    order_id: orders[0].id,
    order_number: orderNumber,
    payment_reference: paymentResponse.data.reference,
    payment_url: paymentResponse.data.authorization_url,
    grand_total: grandTotal,
  });
}

export async function PATCH(request: NextRequest) {
  const supabase = createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { order_id, status } = await request.json();

  const updateData: Record<string, unknown> = { status };
  if (status === "shipped") updateData.shipped_at = new Date().toISOString();
  if (status === "delivered") updateData.delivered_at = new Date().toISOString();

  const { data, error } = await supabase
    .from("orders")
    .update(updateData)
    .eq("id", order_id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
