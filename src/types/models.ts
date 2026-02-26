export type CategoryType = 'Milk' | 'Fruits' | 'Vegetables' | 'Bakery';

export interface Category {
  id: string;
  name: CategoryType;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  description: string;
  image: string;
  price: number;
  unit: string;
  rating: number;
  inStock: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
}

export type OrderStatus = 'Delivered' | 'Processing';

export interface Address {
  id: string;
  label: string;
  fullAddress: string;
}

export interface Order {
  id: string;
  userId: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  addressId: string;
}

export interface Location {
  id: string;
  name: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  backgroundColor: string;
}
