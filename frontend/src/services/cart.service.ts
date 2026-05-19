import api from './api';
import type { Cart, ApiResponse } from '@/types';

export async function getCart(): Promise<Cart> {
  const { data } = await api.get<ApiResponse<Cart>>('/cart');
  return data.data;
}

export async function addToCart(
  productId: string,
  quantity: number
): Promise<Cart> {
  const { data } = await api.post<ApiResponse<Cart>>('/cart', {
    productId,
    quantity,
  });
  return data.data;
}

export async function updateCartItem(
  productId: string,
  quantity: number
): Promise<Cart> {
  const { data } = await api.put<ApiResponse<Cart>>(`/cart/${productId}`, {
    quantity,
  });
  return data.data;
}

export async function removeFromCart(productId: string): Promise<Cart> {
  const { data } = await api.delete<ApiResponse<Cart>>(`/cart/${productId}`);
  return data.data;
}

export async function clearCart(): Promise<{ message: string }> {
  const { data } = await api.delete<ApiResponse<{ message: string }>>('/cart');
  return data.data;
}
