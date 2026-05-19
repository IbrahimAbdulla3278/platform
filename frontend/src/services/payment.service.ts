import api from './api';
import type { ApiResponse } from '@/types';

interface CreateOrderResponse {
  order: {
    id: string;
    amount: number;
    currency: string;
    status: string;
    razorpayOrderId?: string;
  };
}

interface VerifyPaymentDto {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface VerifyPaymentResponse {
  success: boolean;
  message: string;
}

export async function createOrder(
  amount: number
): Promise<CreateOrderResponse> {
  const { data } = await api.post<ApiResponse<CreateOrderResponse>>(
    '/payment/create-order',
    { amount }
  );
  return data.data;
}

export async function verifyPayment(
  dto: VerifyPaymentDto
): Promise<VerifyPaymentResponse> {
  const { data } = await api.post<ApiResponse<VerifyPaymentResponse>>(
    '/payment/verify',
    dto
  );
  return data.data;
}
