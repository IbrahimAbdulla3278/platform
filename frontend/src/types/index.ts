export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
  label?: string;
  _id?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'seller';
  avatar?: string;
  wishlist: string[];
  addresses: Address[];
  createdAt: string;
}

export interface Shop {
  id: string;
  ownerId: string;
  shopName: string;
  slug: string;
  description: string;
  logo?: string;
  banner?: string;
  category: string;
  rating: number;
  totalReviews: number;
  totalProducts: number;
  isActive: boolean;
  isOpen: boolean;
  deliveryAvailable: boolean;
  deliveryFee: number;
  address: string | Address;
  contactEmail: string;
  contactPhone: string;
  createdAt: string;
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string;
  stock: number;
  sold: number;
  ratings: number;
  totalReviews: number;
  variants?: ProductVariant[];
  isActive: boolean;
  tags: string[];
  createdAt: string;
}

export interface ProductVariant {
  name: string;
  value: string;
  price?: number;
  stock?: number;
}

export interface CartItem {
  productId: string;
  shopId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  stock: number;
}

export interface Cart {
  _id: string;
  userId: string;
  items: CartItem[];
}

export interface Order {
  orderId: string;
  userId: string;
  shopId: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  subtotal: number;
  deliveryFee: number;
  tax: number;
  totalAmount: number;
  deliveryStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  shopId: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: Pick<User, 'id' | 'name' | 'avatar'>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  description?: string;
  isActive?: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface RegisterResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}
