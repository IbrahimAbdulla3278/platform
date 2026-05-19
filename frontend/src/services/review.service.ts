import api from './api';
import type { Review, ApiResponse } from '@/types';

interface CreateReviewDto {
  rating: number;
  comment: string;
}

export async function createReview(
  productId: string,
  dto: CreateReviewDto
): Promise<Review> {
  const { data } = await api.post<ApiResponse<Review>>(
    `/products/${productId}/reviews`,
    dto
  );
  return data.data;
}

export async function getProductReviews(
  productId: string
): Promise<Review[]> {
  const { data } = await api.get<ApiResponse<Review[]>>(
    `/products/${productId}/reviews`
  );
  return data.data;
}

export async function deleteReview(
  id: string
): Promise<{ message: string }> {
  const { data } = await api.delete<ApiResponse<{ message: string }>>(
    `/reviews/${id}`
  );
  return data.data;
}
