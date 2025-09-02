export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: string;
  image: string;
  rating: number;
  reviews: number;
  isSponsored?: boolean;
  qrCode?: string;
  inStock: boolean;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  shippingAddress: Address;
  paymentMethod: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}