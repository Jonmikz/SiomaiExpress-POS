
import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, Search, Info, Calculator, X, Tag, ChevronLeft } from 'lucide-react';
import { Product, Category, CartItem } from '../types';

interface POSProps {
  products: Product[];
  onCheckout: (items: CartItem[], notes: string, discount: number) => void;
}

const SimpleCalculator: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleDigit = (digit: string) => {
    setDisplay(prev => prev === '0' ? digit : prev + digit);
  };

  const handleOp = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xs overflow-hidden border border-slate-200">
        <div className="p-4 bg-slate-50 flex items-center justify-between border-b border-slate-100">
          <span className="font-bold text-slate-700">Quick Calculator</span>
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-lg transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>
        <div className="p-6 bg-slate-900 text-right">
          <div className="text-slate-400 text-xs h-4 mb-1">{equation}</div>
          <div className="text-3xl font-bold text-white truncate">{display}</div>
        </div>
        <div className="grid grid-cols-4 gap-2 p-4">
          {['7', '8', '9', '/'].map(btn => (
            <button key={btn} onClick={() => btn === '/' ? handleOp(btn) : handleDigit(btn)} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold text-slate-700">{btn}</button>
          ))}
          {['4', '5', '6', '*'].map(btn => (
            <button key={btn} onClick={() => btn === '*' ? handleOp(btn) : handleDigit(btn)} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold text-slate-700">{btn}</button>
          ))}
          {['1', '2', '3', '-'].map(btn => (
            <button key={btn} onClick={() => btn === '-' ? handleOp(btn) : handleDigit(btn)} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold text-slate-700">{btn}</button>
          ))}
          {['0', 'C', '=', '+'].map(btn => (
            <button key={btn} onClick={() => {
              if (btn === 'C') clear();
              else if (btn === '=') calculate();
              else if (btn === '+') handleOp(btn);
              else handleDigit(btn);
            }} className={`p-4 rounded-xl font-bold ${btn === '=' ? 'bg-orange-500 text-white col-span-1' : 'bg-slate-50 text-slate-700'}`}>{btn}</button>
          ))}
        </div>
      </div>
    </div>
  );
};

const POS: React.FC<POSProps> = ({ products, onCheckout }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notes, setNotes] = useState('');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isCartVisibleMobile, setIsCartVisibleMobile] = useState(false);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    const inCart = cart.find(i => i.id === product.id)?.quantity || 0;
    if (inCart >= product.stock) return;
    
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    setCart((prev) => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      
      const newQty = item.quantity + delta;
      if (newQty > product.stock) return prev;

      return prev
        .map((i) => (i.id === id ? { ...i, quantity: Math.max(0, newQty) } : i))
        .filter((i) => i.quantity > 0);
    });
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'SIOMAI10') {
      setDiscount(0.1);
      alert('10% Discount Applied!');
    } else if (coupon.toUpperCase() === 'MEMBERSHIP') {
      setDiscount(0.15);
      alert('15% Membership Discount Applied!');
    } else {
      setDiscount(0);
      alert('Invalid Coupon Code');
    }
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const total = subtotal - discountAmount;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onCheckout(cart, notes, discountAmount);
    setCart([]);
    setNotes('');
    setCoupon('');
    setDiscount(0);
    setIsCartVisibleMobile(false);
  };

  const cartItemCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="flex flex-col md:flex-row h-full overflow-hidden p-4 md:p-8 animate-in slide-in-from-bottom-4 duration-500 bg-[#F4F5F7] gap-4 md:gap-8 relative">
      
      {/* Products Side */}
      <div className={`flex-1 flex flex-col min-w-0 ${isCartVisibleMobile ? 'hidden md:flex' : 'flex'}`}>
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide shrink-0">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl font-bold whitespace-nowrap transition-all duration-200 text-xs md:text-sm ${
              activeCategory === 'All' ? 'bg-orange-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-100'
            }`}
          >
            All
          </button>
          {Object.values(Category).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl font-bold whitespace-nowrap transition-all duration-200 text-xs md:text-sm ${
                activeCategory === cat ? 'bg-orange-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative mb-4 shrink-0">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search menu..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-100 rounded-xl shadow-sm text-sm text-black focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-y-auto pr-1 pb-20 md:pb-4">
          {filteredProducts.map((product) => {
            const inCart = cart.find(i => i.id === product.id)?.quantity || 0;
            const isOutOfStock = product.stock <= 0;
            const reachedMax = inCart >= product.stock;
            const isLowStock = product.stock > 0 && product.stock <= 20;

            return (
              <div
                key={product.id}
                onClick={() => (!isOutOfStock && !reachedMax) && addToCart(product)}
                className={`bg-white rounded-3xl p-3 md:p-4 border border-slate-100 group transition-all relative overflow-hidden flex flex-col ${
                  (isOutOfStock || reachedMax) 
                    ? 'opacity-60 grayscale shadow-none cursor-not-allowed' 
                    : 'shadow-md hover:shadow-xl hover:-translate-y-1 cursor-pointer'
                }`}
              >
                {isOutOfStock ? (
                  <div className="absolute top-3 left-3 z-10 bg-black text-white px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white">
                    Sold Out
                  </div>
                ) : reachedMax ? (
                   <div className="absolute top-3 left-3 z-10 bg-gray-800 text-white px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white">
                    Limit
                  </div>
                ) : isLowStock ? (
                  <div className="absolute top-3 left-3 z-10 bg-red-600 text-white px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white animate-pulse">
                    Low Stock
                  </div>
                ) : null}

                <div className="relative aspect-[16/9] md:aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-slate-100">
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] md:text-xs font-black text-orange-600 shadow-md">
                     ₱{product.price}
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 text-sm md:text-base group-hover:text-orange-600 transition-colors leading-tight truncate">{product.name}</h3>
                <p className="text-[10px] text-slate-400 font-medium mb-1 uppercase tracking-wider">{product.category}</p>
                
                <div className="flex items-center justify-between mt-auto pt-2">
                   <div className="text-[9px] font-bold text-slate-400">BAG: {inCart}</div>
                  <div className={`p-1.5 rounded-lg transition-all ${(isOutOfStock || reachedMax) ? 'bg-slate-200 text-slate-400' : 'bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white'}`}>
                    <Plus size={16} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Button for Mobile Cart */}
      {!isCartVisibleMobile && cartItemCount > 0 && (
        <button 
          onClick={() => setIsCartVisibleMobile(true)}
          className="md:hidden fixed bottom-6 right-6 left-6 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl z-20 flex items-center justify-between animate-in slide-in-from-bottom-10"
        >
          <div className="flex items-center gap-3">
             <div className="bg-orange-500 p-2 rounded-lg">
                <ShoppingBag size={20} />
             </div>
             <span className="font-bold text-sm">Review Order ({cartItemCount})</span>
          </div>
          <span className="font-black text-lg">₱{total.toFixed(2)}</span>
        </button>
      )}

      {/* Cart Side - Full screen overlay on mobile */}
      <div className={`
        fixed inset-0 bg-white z-[60] flex flex-col transition-transform duration-300
        md:relative md:inset-auto md:w-[380px] lg:w-[420px] md:bg-white md:rounded-[40px] md:shadow-2xl md:border-2 md:border-black md:overflow-hidden md:flex
        ${isCartVisibleMobile ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        {/* Cart Header */}
        <div className="p-4 md:p-8 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsCartVisibleMobile(false)}
              className="md:hidden p-2 bg-slate-100 rounded-lg text-slate-500"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="hidden md:block bg-orange-100 p-2 rounded-xl">
              <ShoppingBag className="text-orange-600" size={20} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight">Current Order</h3>
          </div>
          <span className="bg-slate-900 text-white font-black px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">
            {cartItemCount} Items
          </span>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-300 space-y-4">
              <ShoppingBag size={48} className="opacity-10" />
              <p className="font-bold text-slate-800">Your bag is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-3 group items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <img src={item.imageUrl} className="w-12 h-12 rounded-xl object-cover shadow-sm shrink-0" alt="" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 truncate text-xs">{item.name}</h4>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 bg-white"><Minus size={10} /></button>
                    <span className="font-black text-slate-800 text-[10px] w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 bg-white"><Plus size={10} /></button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <p className="font-bold text-slate-800 text-xs">₱{(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="p-1 text-slate-300 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        <div className="p-4 md:p-8 bg-slate-50/80 space-y-4 border-t border-slate-200 shrink-0">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="COUPON"
              className="flex-1 bg-white border border-slate-200 rounded-xl py-2 px-3 text-[10px] font-bold uppercase text-black"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button 
              onClick={applyCoupon}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-bold"
            >
              APPLY
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-slate-500 font-bold text-[10px] uppercase">
              <span>Subtotal</span>
              <span>₱{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xl md:text-2xl font-black text-slate-900">
              <span>TOTAL</span>
              <span>₱{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className={`flex-1 py-4 rounded-xl font-black text-sm shadow-lg transition-all ${
                cart.length === 0 ? 'bg-slate-200 text-slate-400 shadow-none' : 'bg-orange-500 text-white hover:bg-orange-600'
              }`}
            >
              COMPLETE
            </button>
            <button onClick={() => setIsCalcOpen(true)} className="p-4 bg-black text-white rounded-xl shadow-lg">
              <Calculator size={20} />
            </button>
          </div>
        </div>
      </div>

      {isCalcOpen && <SimpleCalculator onClose={() => setIsCalcOpen(false)} />}
    </div>
  );
};

export default POS;
