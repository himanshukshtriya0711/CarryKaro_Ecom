import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'EcoCarry 1kg Grocery Bag',
    description: 'Perfect for daily grocery shopping. Made from 100% biodegradable materials with reinforced handles.',
    price: 45,
    capacity: '1kg',
    image: 'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.5,
    reviews: 124,
    isSponsored: false,
    inStock: true,
    category: 'grocery'
  },
  {
    id: '2',
    name: 'EcoCarry 2-3kg Shopping Bag',
    description: 'Ideal for medium shopping trips. Features advertising space and QR code for brand promotions.',
    price: 75,
    capacity: '2-3kg',
    image: 'https://images.pexels.com/photos/4992812/pexels-photo-4992812.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.7,
    reviews: 89,
    isSponsored: true,
    inStock: true,
    category: 'shopping'
  },
  {
    id: '3',
    name: 'EcoCarry 5kg Bulk Storage Bag',
    description: 'Heavy-duty bag for bulk purchases. Extra strong construction with premium advertising display.',
    price: 120,
    capacity: '5kg',
    image: 'https://images.pexels.com/photos/6347707/pexels-photo-6347707.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.8,
    reviews: 156,
    isSponsored: false,
    inStock: true,
    category: 'bulk'
  },
  {
    id: '4',
    name: 'EcoCarry 1kg Organic Cotton Bag',
    description: 'Premium organic cotton construction with natural dyes. Perfect for conscious consumers.',
    price: 65,
    capacity: '1kg',
    image: 'https://images.pexels.com/photos/6347875/pexels-photo-6347875.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.6,
    reviews: 78,
    isSponsored: false,
    inStock: true,
    category: 'premium'
  },
  {
    id: '5',
    name: 'EcoCarry 2-3kg Hemp Blend Bag',
    description: 'Durable hemp and organic cotton blend. Features interactive QR codes for customer engagement.',
    price: 85,
    capacity: '2-3kg',
    image: 'https://images.pexels.com/photos/4992812/pexels-photo-4992812.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.4,
    reviews: 112,
    isSponsored: true,
    inStock: true,
    category: 'hemp'
  },
  {
    id: '6',
    name: 'EcoCarry 5kg Industrial Strength Bag',
    description: 'Maximum durability for heavy loads. Commercial-grade construction with large advertising panel.',
    price: 150,
    capacity: '5kg',
    image: 'https://images.pexels.com/photos/6347707/pexels-photo-6347707.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.9,
    reviews: 203,
    isSponsored: false,
    inStock: true,
    category: 'commercial'
  }
];