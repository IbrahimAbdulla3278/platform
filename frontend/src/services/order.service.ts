import api from './api';
import type { Order, ApiResponse, PaginatedResponse } from '@/types';

interface CreateOrderDto {
  shopId: string;
  items: { productId: string; quantity: number }[];
  shippingAddress: string;
  paymentMethod: string;
}

export async function createOrder(dto: CreateOrderDto): Promise<Order> {
  const { data } = await api.post<ApiResponse<Order>>('/orders', dto);
  return data.data;
}

export async function getOrders(): Promise<Order[]> {
  const { data } = await api.get<PaginatedResponse<Order>>('/orders');
  return data.data;
}

export async function getOrder(id: string): Promise<Order> {
  const { data } = await api.get<ApiResponse<Order>>(`/orders/${id}`);
  return data.data;
}

export async function cancelOrder(id: string): Promise<Order> {
  const { data } = await api.put<ApiResponse<Order>>(`/orders/${id}/cancel`);
  return data.data;
}
