import api from './api';
import type { Category, ApiResponse } from '@/types';

const fallbackCategories: Category[] = [
  { id: '1', name: 'Fashion', slug: 'fashion', icon: '👗', image: '', description: 'Premium fashion wear', isActive: true },
  { id: '2', name: 'Electronics', slug: 'electronics', icon: '📱', image: '', description: 'Latest gadgets and tech', isActive: true },
  { id: '3', name: 'Perfumes', slug: 'perfumes', icon: '🧴', image: '', description: 'Luxury fragrances', isActive: true },
  { id: '4', name: 'Watches', slug: 'watches', icon: '⌚', image: '', description: 'Premium timepieces', isActive: true },
  { id: '5', name: 'Shoes', slug: 'shoes', icon: '👟', image: '', description: 'Designer footwear', isActive: true },
  { id: '6', name: 'Jewelry', slug: 'jewelry', icon: '💎', image: '', description: 'Fine jewelry and accessories', isActive: true },
];

export async function getCategories(): Promise<Category[]> {
  api.get<ApiResponse<Category[]>>('/categories').catch(() => {});
  return fallbackCategories;
}
