
import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, X, Check, Package2, Image as ImageIcon, Key } from 'lucide-react';
import { Product, Category } from '../types';

interface InventoryProps {
  products: Product[];
  onAdd: (product: Omit<Product, 'id' | 'sku'>) => void;
  onUpdate: (product: Product) => void;
  onDelete: (id: string) => void;
}

const Inventory: React.FC<InventoryProps> = ({ products, onAdd, onUpdate, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    sku: '',
    name: '',
    description: '',
    price: 0,
    category: Category.SIOMAI,
    stock: 0,
    imageUrl: 'https://picsum.photos/400/300'
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      sku: 'AUTO-GENERATED',
      name: '',
      description: '',
      price: 0,
      category: Category.SIOMAI,
      stock: 0,
      imageUrl: 'https://picsum.photos/seed/' + Math.random() + '/400/300'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdate({ ...formData, id: editingProduct.id } as Product);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 p-4 md:p-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search stocks..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-100 rounded-xl shadow-sm text-sm text-black focus:outline-none focus:ring-2 focus:ring-orange-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button
          onClick={handleOpenAdd}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 text-white font-bold rounded-xl md:rounded-2xl hover:bg-orange-600 shadow-lg shadow-orange-100 transition-all text-sm"
        >
          <Plus size={18} />
          Add Item
        </button>
      </div>

      <div className="bg-white rounded-2xl md:rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Product</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Price</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stock</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.imageUrl} className="w-10 h-10 rounded-lg object-cover shadow-sm shrink-0" alt="" />
                      <div>
                        <p className="font-bold text-slate-800 text-xs">{product.name}</p>
                        <p className="text-[10px] text-slate-400">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 bg-slate-100 rounded-full text-[8px] font-black uppercase text-slate-600 tracking-wider">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-800 text-xs">₱{product.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                       <span className="font-bold text-slate-600 text-[10px]">{product.stock} pcs</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleOpenEdit(product)} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => onDelete(product.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-3xl md:rounded-[40px] shadow-2xl overflow-hidden border-2 border-black max-h-[90vh] flex flex-col">
            <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <h3 className="text-lg md:text-xl font-bold text-slate-800">
                {editingProduct ? 'Update Product' : 'New Item'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 p-1"><X size={24} /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 md:p-8 space-y-4 md:space-y-6 overflow-y-auto">
              <div>
                <label className="block text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Name</label>
                <input required type="text" className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs md:text-sm text-black font-bold focus:ring-2 focus:ring-orange-200 focus:outline-none" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Price (₱)</label>
                  <input required type="number" className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs md:text-sm text-black font-bold" value={formData.price} onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="block text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Stock</label>
                  <input required type="number" className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs md:text-sm text-black font-bold" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })} />
                </div>
              </div>

              <div>
                <label className="block text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Category</label>
                <select className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs md:text-sm font-bold" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}>
                  {Object.values(Category).map(cat => (<option key={cat} value={cat}>{cat}</option>))}
                </select>
              </div>

              <div className="flex gap-2 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 md:py-4 font-bold text-slate-500 text-xs md:text-sm hover:bg-slate-50 rounded-xl">Cancel</button>
                <button type="submit" className="flex-1 py-3 md:py-4 bg-orange-500 text-white font-bold rounded-xl md:rounded-2xl text-xs md:text-sm shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all flex items-center justify-center gap-2">
                  <Check size={18} />
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
