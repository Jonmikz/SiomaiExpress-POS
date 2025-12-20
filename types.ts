
export enum Category {
  SIOMAI = 'Siomai',
  RICE = 'Rice Toppings',
  DRINKS = 'Drinks',
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  stock: number;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Transaction {
  id: string;
  timestamp: number;
  items: CartItem[];
  total: number;
  discount: number;
  notes?: string;
}

export interface Member {
  id: string;
  name: string;
  points: number;
  totalSpent: number;
  highestBill: number;
  photo: string;
  joinDate: string;
}

export interface Franchisee {
  id: string;
  owner: string;
  location: string;
  monthlyDues: number;
  totalOrders: number;
  status: 'Active' | 'Pending' | 'Overdue';
  contact: string;
}

export type View = 'dashboard' | 'pos' | 'sales' | 'inventory' | 'membership' | 'franchise';
