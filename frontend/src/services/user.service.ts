import api from './api';
import type { User, Address, ApiResponse } from '@/types';

export async function getProfile(): Promise<User> {
  const { data } = await api.get<ApiResponse<User>>('/users/profile');
  return data.data;
}

export async function updateProfile(
  dto: Partial<Pick<User, 'name' | 'avatar'>>
): Promise<User> {
  const { data } = await api.put<ApiResponse<User>>('/users/profile', dto);
  return data.data;
}

export async function addToWishlist(productId: string): Promise<User> {
  const { data } = await api.post<ApiResponse<User>>(
    `/users/wishlist/${productId}`
  );
  return data.data;
}

export async function removeFromWishlist(productId: string): Promise<User> {
  const { data } = await api.delete<ApiResponse<User>>(
    `/users/wishlist/${productId}`
  );
  return data.data;
}

export async function getWishlist(): Promise<string[]> {
  const { data } = await api.get<ApiResponse<string[]>>('/users/wishlist');
  return data.data;
}

export async function addAddress(
  dto: Omit<Address, '_id'>
): Promise<Address> {
  const { data } = await api.post<ApiResponse<Address>>('/users/addresses', dto);
  return data.data;
}

export async function updateAddress(
  id: string,
  dto: Partial<Address>
): Promise<Address> {
  const { data } = await api.put<ApiResponse<Address>>(
    `/users/addresses/${id}`,
    dto
  );
  return data.data;
}

export async function deleteAddress(id: string): Promise<{ message: string }> {
  const { data } = await api.delete<ApiResponse<{ message: string }>>(
    `/users/addresses/${id}`
  );
  return data.data;
}
