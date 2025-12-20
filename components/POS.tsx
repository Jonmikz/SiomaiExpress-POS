
import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, Search, Info, Calculator, X, Tag } from 'lucide-react';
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

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    const inCart = cart.find(i => i.id === product.id)?.quantity || 0;
    // Check if adding one more would exceed stock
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
      // Prevent adding more than available stock
      if (newQty > product.stock) return prev;

      return prev
        .map((i) => (i.id === id ? { ...i, quantity: Math.max(0, newQty) } : i))
        .filter((i) => i.quantity > 0);
    });
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'SIOMAI10') {
      setDiscount(0.1); // 10% discount
      alert('10% Discount Applied!');
    } else if (coupon.toUpperCase() === 'MEMBERSHIP') {
      setDiscount(0.15); // 15% discount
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
  };

  return (
    <div className="flex gap-8 h-full p-8 animate-in slide-in-from-bottom-4 duration-500 bg-[#F4F5F7]">
      {/* Products Side */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-200 shadow-sm ${
              activeCategory === 'All' ? 'bg-orange-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-100'
            }`}
          >
            All Products
          </button>
          {Object.values(Category).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-200 shadow-sm ${
                activeCategory === cat ? 'bg-orange-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search delicious siomai..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-black focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto pr-2 pb-4">
          {filteredProducts.map((product) => {
            const inCart = cart.find(i => i.id === product.id)?.quantity || 0;
            const isOutOfStock = product.stock <= 0;
            const reachedMax = inCart >= product.stock;
            const isLowStock = product.stock > 0 && product.stock <= 20;

            return (
              <div
                key={product.id}
                onClick={() => (!isOutOfStock && !reachedMax) && addToCart(product)}
                className={`bg-white rounded-3xl p-4 border border-slate-100 group transition-all relative overflow-hidden flex flex-col ${
                  (isOutOfStock || reachedMax) 
                    ? 'opacity-60 grayscale shadow-none cursor-not-allowed' 
                    : 'shadow-md hover:shadow-2xl hover:-translate-y-1 cursor-pointer'
                }`}
              >
                {/* Out of Stock / Low Stock Stickers */}
                {isOutOfStock ? (
                  <div className="absolute top-4 left-4 z-10 bg-black text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg transform -rotate-12 border-2 border-white">
                    Sold Out
                  </div>
                ) : reachedMax ? (
                   <div className="absolute top-4 left-4 z-10 bg-gray-800 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg transform -rotate-6 border-2 border-white">
                    Limit Reached
                  </div>
                ) : isLowStock ? (
                  <div className="absolute top-4 left-4 z-10 bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg transform -rotate-6 border-2 border-white animate-pulse">
                    {product.stock} remaining
                  </div>
                ) : null}

                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100">
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black text-orange-600 shadow-md">
                     ₱{product.price}
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 text-lg group-hover:text-orange-600 transition-colors leading-tight">{product.name}</h3>
                <p className="text-xs text-slate-400 font-medium mb-1 uppercase tracking-wider">{product.category}</p>
                <p className="text-sm text-slate-500 line-clamp-2 mt-1 mb-4 flex-1">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto">
                   <div className="text-[10px] font-bold text-slate-400">STOCK: {product.stock} (In Bag: {inCart})</div>
                  <div className={`p-2 rounded-xl transition-all ${(isOutOfStock || reachedMax) ? 'bg-slate-200 text-slate-400' : 'bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white'}`}>
                    <Plus size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Side */}
      <div className="w-[420px] bg-white rounded-[40px] shadow-2xl flex flex-col border-2 border-black overflow-hidden h-[calc(100vh-100px)]">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-xl">
              <ShoppingBag className="text-orange-600" size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">Current Order</h3>
          </div>
          <span className="bg-slate-900 text-white font-black px-4 py-1.5 rounded-full text-xs uppercase tracking-widest">
            {cart.reduce((a, b) => a + b.quantity, 0)} Items
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-300 space-y-6">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center border-4 border-dashed border-slate-100">
                <ShoppingBag size={48} className="opacity-20" />
              </div>
              <p className="font-bold text-slate-800 text-lg">Your bag is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 group items-center bg-slate-50 p-4 rounded-3xl border border-slate-100">
                <img src={item.imageUrl} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 truncate text-sm">{item.name}</h4>
                  <p className="text-xs text-slate-500 font-bold">₱{item.price.toFixed(2)} ea.</p>
                  <div className="flex items-center gap-4 mt-3">
                    <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-orange-600 transition-all shadow-sm bg-white"><Minus size={12} /></button>
                    <span className="font-black text-slate-800 text-xs w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-orange-600 transition-all shadow-sm bg-white"><Plus size={12} /></button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                   <p className="font-bold text-slate-800 text-sm">₱{(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-8 bg-slate-50/80 space-y-4 border-t border-slate-200">
          {/* Coupon Code Input */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="PROMO CODE"
                className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold uppercase text-black focus:outline-none focus:ring-2 focus:ring-orange-200"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
            </div>
            <button 
              onClick={applyCoupon}
              className="px-4 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold hover:bg-slate-800 transition-all"
            >
              APPLY
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-slate-500 font-bold text-xs uppercase tracking-wider">
              <span>Subtotal</span>
              <span>₱{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex items-center justify-between text-emerald-600 font-bold text-xs uppercase tracking-wider">
                <span>Discount ({discount * 100}%)</span>
                <span>- ₱{discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-3xl font-black text-slate-900">
              <span className="tracking-tighter">TOTAL</span>
              <span>₱{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="relative group">
            <Info size={14} className="absolute left-4 top-4 text-slate-400" />
            <textarea
              placeholder="Order notes..."
              className="w-full bg-white border border-slate-200 rounded-[20px] p-4 pl-10 text-sm text-black focus:outline-none focus:ring-2 focus:ring-orange-100 min-h-[70px] transition-all resize-none shadow-sm"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className={`flex-1 py-5 rounded-[24px] font-black text-lg shadow-xl transition-all flex items-center justify-center gap-2 ${
                cart.length === 0 ? 'bg-slate-200 text-slate-400 shadow-none' : 'bg-orange-500 text-white hover:bg-orange-600'
              }`}
            >
              COMPLETE ORDER
            </button>
            <button onClick={() => setIsCalcOpen(true)} className="p-5 bg-black text-white rounded-[24px] shadow-lg hover:bg-slate-800 active:scale-95 transition-all">
              <Calculator size={24} />
            </button>
          </div>
        </div>
      </div>

      {isCalcOpen && <SimpleCalculator onClose={() => setIsCalcOpen(false)} />}
    </div>
  );
};

export default POS;
