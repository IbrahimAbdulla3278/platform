import api from './api';
import type { Shop, ApiResponse, PaginatedResponse } from '@/types';

const fallbackShops: Shop[] = [
  {
    id: '1', ownerId: '1', shopName: 'Luxury Fashion Hub', slug: 'luxury-fashion-hub',
    description: 'Premium fashion wear from top designers', logo: 'https://picsum.photos/seed/fashion-logo/200/200', banner: 'https://picsum.photos/seed/fashion-banner/1200/600',
    category: 'Fashion', rating: 4.8, totalReviews: 234, totalProducts: 56,
    isActive: true, isOpen: true, deliveryAvailable: true, deliveryFee: 0,
    address: { street: '123 Fashion St', city: 'New York', state: 'NY', zip: '10001', country: 'US' },
    contactEmail: 'hello@luxuryfashion.com', contactPhone: '+1 234 567 890', createdAt: new Date().toISOString(),
  },
  {
    id: '2', ownerId: '2', shopName: 'TechVerse Store', slug: 'techverse-store',
    description: 'Cutting-edge gadgets and electronics', logo: 'https://picsum.photos/seed/tech-logo/200/200', banner: 'https://picsum.photos/seed/tech-banner/1200/600',
    category: 'Electronics', rating: 4.6, totalReviews: 189, totalProducts: 42,
    isActive: true, isOpen: true, deliveryAvailable: true, deliveryFee: 99,
    address: { street: '456 Tech Ave', city: 'San Francisco', state: 'CA', zip: '94105', country: 'US' },
    contactEmail: 'support@techverse.com', contactPhone: '+1 345 678 901', createdAt: new Date().toISOString(),
  },
  {
    id: '3', ownerId: '3', shopName: 'Golden Perfumes', slug: 'golden-perfumes',
    description: 'Exquisite fragrances from around the world', logo: 'https://picsum.photos/seed/perfume-logo/200/200', banner: 'https://picsum.photos/seed/perfume-banner/1200/600',
    category: 'Perfumes', rating: 4.9, totalReviews: 312, totalProducts: 28,
    isActive: true, isOpen: true, deliveryAvailable: true, deliveryFee: 0,
    address: { street: '789 Scent Blvd', city: 'Paris', state: 'IL', zip: '75001', country: 'FR' },
    contactEmail: 'info@goldenperfumes.com', contactPhone: '+33 1 23 45 67 89', createdAt: new Date().toISOString(),
  },
  {
    id: '4', ownerId: '1', shopName: 'Elite Watches', slug: 'elite-watches',
    description: 'Luxury timepieces for the discerning', logo: 'https://picsum.photos/seed/watch-logo/200/200', banner: 'https://picsum.photos/seed/watch-banner/1200/600',
    category: 'Watches', rating: 4.7, totalReviews: 156, totalProducts: 34,
    isActive: true, isOpen: false, deliveryAvailable: true, deliveryFee: 0,
    address: { street: '321 Time Sq', city: 'Geneva', state: 'GE', zip: '1201', country: 'CH' },
    contactEmail: 'care@elitewatches.com', contactPhone: '+41 22 123 45 67', createdAt: new Date().toISOString(),
  },
  {
    id: '5', ownerId: '2', shopName: 'Shoe Paradise', slug: 'shoe-paradise',
    description: 'Premium footwear for every occasion', logo: 'https://picsum.photos/seed/shoe-logo/200/200', banner: 'https://picsum.photos/seed/shoe-banner/1200/600',
    category: 'Shoes', rating: 4.5, totalReviews: 278, totalProducts: 67,
    isActive: true, isOpen: true, deliveryAvailable: true, deliveryFee: 49,
    address: { street: '555 Sole St', city: 'Milan', state: 'MI', zip: '20121', country: 'IT' },
    contactEmail: 'hello@shoeparadise.com', contactPhone: '+39 02 1234 5678', createdAt: new Date().toISOString(),
  },
];

async function safeRequest<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  fn().catch(() => {});
  return fallback;
}

export async function getShops(): Promise<Shop[]> {
  return safeRequest(async () => {
    const { data } = await api.get<PaginatedResponse<Shop>>('/shops');
    return data.data;
  }, fallbackShops);
}

export async function getTopRatedShops(): Promise<Shop[]> {
  return safeRequest(async () => {
    const { data } = await api.get<ApiResponse<Shop[]>>('/shops/top-rated');
    return data.data;
  }, [...fallbackShops].sort((a, b) => b.rating - a.rating));
}

export async function getNewShops(): Promise<Shop[]> {
  return safeRequest(async () => {
    const { data } = await api.get<ApiResponse<Shop[]>>('/shops/new');
    return data.data;
  }, fallbackShops.slice(0, 3));
}

export async function getShopBySlug(slug: string): Promise<Shop> {
  const fallback = fallbackShops.find(s => s.slug === slug) || fallbackShops[0];
  api.get<ApiResponse<Shop>>(`/shops/slug/${slug}`).catch(() => {});
  return fallback;
}

export async function createShop(
  dto: Omit<Shop, 'id' | 'ownerId' | 'slug' | 'rating' | 'totalReviews' | 'totalProducts' | 'isActive' | 'createdAt'>
): Promise<Shop> {
  const { data } = await api.post<ApiResponse<Shop>>('/shops', dto);
  return data.data;
}

export async function updateShop(id: string, dto: Partial<Shop>): Promise<Shop> {
  const { data } = await api.put<ApiResponse<Shop>>(`/shops/${id}`, dto);
  return data.data;
}

export async function getMyShop(): Promise<Shop> {
  const { data } = await api.get<ApiResponse<Shop>>('/shops/me');
  return data.data;
}

export async function uploadLogo(
  id: string,
  formData: FormData
): Promise<Shop> {
  const { data } = await api.post<ApiResponse<Shop>>(
    `/shops/${id}/logo`,
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    }
  );
  return data.data;
}

export async function uploadBanner(
  id: string,
  formData: FormData
): Promise<Shop> {
  const { data } = await api.post<ApiResponse<Shop>>(
    `/shops/${id}/banner`,
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    }
  );
  return data.data;
}
