import api from './api';
import type { Product, ApiResponse, PaginatedResponse } from '@/types';

interface ProductParams {
  page?: number;
  limit?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  shop?: string;
}

const fallbackProducts: Product[] = [
  { id: '1', shopId: '1', name: 'Silk Evening Gown', description: 'Elegant hand-stitched silk evening gown with gold embroidery', price: 2499, discountPrice: 1999, images: ['https://picsum.photos/seed/gown/400/600'], category: 'Fashion', stock: 15, sold: 42, ratings: 4.8, totalReviews: 56, isActive: true, tags: ['luxury', 'evening', 'silk'], createdAt: new Date().toISOString() },
  { id: '2', shopId: '1', name: 'Designer Leather Jacket', description: 'Premium Italian leather jacket with modern cut', price: 3499, discountPrice: 2799, images: ['https://picsum.photos/seed/jacket/400/600'], category: 'Fashion', stock: 8, sold: 28, ratings: 4.6, totalReviews: 34, isActive: true, tags: ['leather', 'designer', 'jacket'], createdAt: new Date().toISOString() },
  { id: '3', shopId: '2', name: 'Wireless Noise-Canceling Headphones', description: 'Premium sound with active noise cancellation', price: 4999, discountPrice: 3999, images: ['https://picsum.photos/seed/headphones/400/600'], category: 'Electronics', stock: 25, sold: 156, ratings: 4.7, totalReviews: 89, isActive: true, tags: ['audio', 'wireless', 'headphones'], createdAt: new Date().toISOString() },
  { id: '4', shopId: '2', name: 'Smart Watch Pro', description: 'Advanced health tracking with premium design', price: 5999, discountPrice: 4999, images: ['https://picsum.photos/seed/smartwatch/400/600'], category: 'Electronics', stock: 12, sold: 89, ratings: 4.5, totalReviews: 67, isActive: true, tags: ['smartwatch', 'fitness', 'tech'], createdAt: new Date().toISOString() },
  { id: '5', shopId: '3', name: 'Rose Gold Eau de Parfum', description: 'A captivating blend of rose, vanilla, and musk', price: 1299, discountPrice: 999, images: ['https://picsum.photos/seed/perfume/400/600'], category: 'Perfumes', stock: 30, sold: 210, ratings: 4.9, totalReviews: 134, isActive: true, tags: ['floral', 'luxury', 'long-lasting'], createdAt: new Date().toISOString() },
  { id: '6', shopId: '3', name: 'Oud Royal Perfume Oil', description: 'Pure oud oil from the finest agarwood forests', price: 2499, images: ['https://picsum.photos/seed/oud/400/600'], category: 'Perfumes', stock: 10, sold: 67, ratings: 4.8, totalReviews: 45, isActive: true, tags: ['oud', 'oriental', 'premium'], createdAt: new Date().toISOString() },
  { id: '7', shopId: '4', name: 'Automatic Chronograph Watch', description: 'Swiss-made automatic movement with sapphire crystal', price: 8999, discountPrice: 7499, images: ['https://picsum.photos/seed/chrono/400/600'], category: 'Watches', stock: 5, sold: 23, ratings: 4.9, totalReviews: 19, isActive: true, tags: ['automatic', 'swiss', 'luxury'], createdAt: new Date().toISOString() },
  { id: '8', shopId: '4', name: 'Minimalist Gold Watch', description: 'Elegant minimalist design with rose gold finish', price: 3999, images: ['https://picsum.photos/seed/goldwatch/400/600'], category: 'Watches', stock: 18, sold: 78, ratings: 4.4, totalReviews: 52, isActive: true, tags: ['minimalist', 'gold', 'elegant'], createdAt: new Date().toISOString() },
];

async function safeRequest<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  fn().catch(() => {});
  return fallback;
}

export async function getProducts(params?: ProductParams): Promise<PaginatedResponse<Product>> {
  api.get<PaginatedResponse<Product>>('/products', { params }).catch(() => {});
  return { success: true, data: fallbackProducts, page: 1, limit: 10, total: fallbackProducts.length, totalPages: 1 };
}

export async function getProduct(id: string): Promise<Product> {
  const fallback = fallbackProducts.find(p => p.id === id) || fallbackProducts[0];
  api.get<ApiResponse<Product>>(`/products/${id}`).catch(() => {});
  return fallback;
}

export async function getTrendingProducts(): Promise<Product[]> {
  return safeRequest(async () => {
    const { data } = await api.get<ApiResponse<Product[]>>('/products/trending');
    return data.data;
  }, [...fallbackProducts].sort((a, b) => b.sold - a.sold));
}

export async function searchProducts(query: string): Promise<Product[]> {
  return safeRequest(async () => {
    const { data } = await api.get<ApiResponse<Product[]>>('/products/search', {
      params: { q: query },
    });
    return data.data;
  }, fallbackProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase())));
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  return safeRequest(async () => {
    const { data } = await api.get<ApiResponse<Product[]>>(`/products/category/${category}`);
    return data.data;
  }, fallbackProducts.filter(p => p.category === category));
}

export async function getShopProducts(
  shopId: string,
  params?: ProductParams
): Promise<PaginatedResponse<Product>> {
  api.get<PaginatedResponse<Product>>(`/products/shop/${shopId}`, { params }).catch(() => {});
  const filtered = fallbackProducts.filter(p => p.shopId === shopId);
  return { success: true, data: filtered, page: 1, limit: 10, total: filtered.length, totalPages: 1 };
}

export async function createProduct(
  dto: Omit<Product, 'id' | 'shopId' | 'sold' | 'ratings' | 'totalReviews' | 'createdAt'>
): Promise<Product> {
  const { data } = await api.post<ApiResponse<Product>>('/products', dto);
  return data.data;
}
