import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { verifyWebhookSignature } from "@/lib/paystack/webhook-handler";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("x-paystack-signature") || "";

  if (!verifyWebhookSignature(body, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(body);

  if (event.event === "charge.success") {
    const { metadata } = event.data;
    const supabase = createServiceRoleClient();

    const orderId = metadata.order_id;

    const { data: order } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    await supabase
      .from("orders")
      .update({
        status: "paid",
        paid_at: new Date().toISOString(),
      })
      .eq("id", orderId);

    if (order.creator_id && order.commission_amount > 0) {
      await supabase.from("commissions").insert({
        creator_id: order.creator_id,
        order_id: orderId,
        amount: order.commission_amount,
        status: "pending",
      });
    }

    const { data: product } = await supabase
      .from("products")
      .select("inventory_count")
      .eq("id", order.product_id)
      .single();

    if (product) {
      await supabase
        .from("products")
        .update({
          inventory_count: Math.max(
            0,
            product.inventory_count - order.quantity
          ),
        })
        .eq("id", order.product_id);
    }
  }

  return NextResponse.json({ received: true });
}
