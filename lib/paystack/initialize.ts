interface InitializePaymentParams {
  email: string;
  amount: number;
  metadata: Record<string, unknown>;
  callback_url: string;
}

interface PaystackInitResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export async function initializePayment({
  email,
  amount,
  metadata,
  callback_url,
}: InitializePaymentParams): Promise<PaystackInitResponse> {
  const response = await fetch(
    "https://api.paystack.co/transaction/initialize",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, amount, metadata, callback_url }),
    }
  );
  return response.json();
}
