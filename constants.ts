
import { Category, Product, Member, Franchisee } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'SIO-PRK-001',
    name: 'Pork Siomai (4pcs)',
    description: 'Classic steamed pork siomai with chili garlic sauce.',
    price: 45,
    category: Category.SIOMAI,
    stock: 100,
    imageUrl: 'https://picsum.photos/seed/pork/400/300',
  },
  {
    id: '2',
    sku: 'SIO-BEEF-002',
    name: 'Beef Siomai (4pcs)',
    description: 'Savory beef siomai infused with special spices.',
    price: 50,
    category: Category.SIOMAI,
    stock: 80,
    imageUrl: 'https://picsum.photos/seed/beef/400/300',
  },
  {
    id: '3',
    sku: 'SIO-JAP-003',
    name: 'Japanese Siomai (4pcs)',
    description: 'Premium siomai wrapped in nori seaweed.',
    price: 60,
    category: Category.SIOMAI,
    stock: 50,
    imageUrl: 'https://picsum.photos/seed/japanese/400/300',
  },
  {
    id: '4',
    sku: 'RIC-SIO-004',
    name: 'Siomai with Rice',
    description: '4 pieces of pork siomai served with steamed rice and egg.',
    price: 75,
    category: Category.RICE,
    stock: 60,
    imageUrl: 'https://picsum.photos/seed/rice1/400/300',
  },
  {
    id: '5',
    sku: 'RIC-PAR-005',
    name: 'Beef Pares w/ Rice',
    description: 'Traditional braised beef pares served with garlic rice.',
    price: 120,
    category: Category.RICE,
    stock: 15,
    imageUrl: 'https://picsum.photos/seed/pares/400/300',
  },
  {
    id: '6',
    sku: 'DRK-GUL-006',
    name: 'Gulaman (500ml)',
    description: 'Refreshing sweet sago\'t gulaman drink.',
    price: 25,
    category: Category.DRINKS,
    stock: 150,
    imageUrl: 'https://picsum.photos/seed/drink1/400/300',
  },
];

export const INITIAL_MEMBERS: Member[] = [
  { id: 'M1', name: 'Dudz Pa Gid', points: 1250, totalSpent: 15400, highestBill: 1200, photo: 'https://i.pravatar.cc/150?u=dudz', joinDate: '2023-01-15' },
  { id: 'M2', name: 'Paday', points: 840, totalSpent: 9200, highestBill: 850, photo: 'https://i.pravatar.cc/150?u=paday', joinDate: '2023-03-22' },
  { id: 'M3', name: 'Tammy', points: 2100, totalSpent: 28900, highestBill: 2500, photo: 'https://i.pravatar.cc/150?u=tammy', joinDate: '2022-11-05' },
  { id: 'M4', name: 'Sujey', points: 450, totalSpent: 3500, highestBill: 420, photo: 'https://i.pravatar.cc/150?u=sujey', joinDate: '2023-08-10' },
  { id: 'M5', name: 'Sophie', points: 1800, totalSpent: 12450, highestBill: 1100, photo: 'https://i.pravatar.cc/150?u=sophie', joinDate: '2023-02-28' },
  { id: 'M6', name: 'Ikoy', points: 3000, totalSpent: 45000, highestBill: 3200, photo: 'https://i.pravatar.cc/150?u=ikoy', joinDate: '2022-05-12' },
];

export const INITIAL_FRANCHISEES: Franchisee[] = [
  { id: 'F1', owner: 'Ronaldo M.', location: 'Quezon City', monthlyDues: 5000, totalOrders: 45, status: 'Active', contact: '09123456789' },
  { id: 'F2', owner: 'Bong B.', location: 'Makati City', monthlyDues: 5000, totalOrders: 32, status: 'Active', contact: '09234567890' },
  { id: 'F3', owner: 'Leni R.', location: 'Baguio City', monthlyDues: 5000, totalOrders: 12, status: 'Overdue', contact: '09345678901' },
];
