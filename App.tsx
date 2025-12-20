
import React, { useState, useCallback, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';
import Membership from './components/Membership';
import Franchise from './components/Franchise';
import SalesHistory from './components/SalesHistory';
import { View, Product, Transaction, CartItem, Member, Franchisee } from './types';
import { INITIAL_PRODUCTS, INITIAL_MEMBERS, INITIAL_FRANCHISEES } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('pos');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [members] = useState<Member[]>(INITIAL_MEMBERS);
  const [franchisees] = useState<Franchisee[]>(INITIAL_FRANCHISEES);

  useEffect(() => {
    const savedProducts = localStorage.getItem('siomai_products');
    const savedTransactions = localStorage.getItem('siomai_transactions');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('siomai_products', JSON.stringify(newProducts));
  };

  const handleCheckout = useCallback((items: CartItem[], notes: string, discount: number) => {
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const total = subtotal - discount;
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      timestamp: Date.now(),
      items,
      total,
      discount,
      notes,
    };

    const newTransactions = [...transactions, newTransaction];
    setTransactions(newTransactions);
    localStorage.setItem('siomai_transactions', JSON.stringify(newTransactions));

    // Update stock levels
    const updatedProducts = products.map(p => {
      const cartMatch = items.find(item => item.id === p.id);
      if (cartMatch) {
        return { ...p, stock: Math.max(0, p.stock - cartMatch.quantity) };
      }
      return p;
    });
    saveProducts(updatedProducts);
    
    alert(`Order #${newTransaction.id} completed! Total: ₱${total.toFixed(2)}`);
  }, [transactions, products]);

  const generateSKU = (name: string, category: string) => {
    const prefix = category.substring(0, 3).toUpperCase();
    const suffix = Math.floor(100 + Math.random() * 900);
    const shortName = name.substring(0, 3).toUpperCase();
    return `${prefix}-${shortName}-${suffix}`;
  };

  const handleAddProduct = (newProduct: Omit<Product, 'id' | 'sku'>) => {
    const product: Product = {
      ...newProduct,
      id: Math.random().toString(36).substr(2, 9),
      sku: generateSKU(newProduct.name, newProduct.category),
    } as Product;
    saveProducts([...products, product]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    saveProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Remove from inventory?')) {
      saveProducts(products.filter(p => p.id !== id));
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard transactions={transactions} products={products} />;
      case 'pos':
        return <POS products={products} onCheckout={handleCheckout} />;
      case 'sales':
        return <SalesHistory transactions={transactions} />;
      case 'inventory':
        return <Inventory products={products} onAdd={handleAddProduct} onUpdate={handleUpdateProduct} onDelete={handleDeleteProduct} />;
      case 'membership':
        return <Membership members={members} />;
      case 'franchise':
        return <Franchise franchisees={franchisees} />;
      default:
        return <POS products={products} onCheckout={handleCheckout} />;
    }
  };

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
    </Layout>
  );
};

export default App;
