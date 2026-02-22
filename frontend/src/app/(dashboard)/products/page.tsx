'use client';

import { useState } from 'react';
import {
  Plus, Search, Package, Layers, Tag, Edit2, Trash2,
  ToggleLeft, ToggleRight, Filter
} from 'lucide-react';
import { mockProducts } from '@/lib/mock-data';
import { formatCurrency, cn } from '@/lib/utils';
import type { Product } from '@/lib/types';

function ProductCard({ product }: { product: Product }) {
  const typeColor = product.type === 'SERVICE' ? '#4F46E5' : '#059669';
  const typeBg = product.type === 'SERVICE' ? '#EEF2FF' : '#ECFDF5';

  return (
    <div className="card-hover p-5 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: typeBg }}>
            {product.type === 'SERVICE' ? (
              <Layers size={20} style={{ color: typeColor }} />
            ) : (
              <Package size={20} style={{ color: typeColor }} />
            )}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm">{product.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">HSN/SAC: {product.hsnSacCode}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={cn('badge text-[10px]', product.type === 'SERVICE' ? 'badge-primary' : 'badge-success')}>
            {product.type}
          </span>
          {!product.isActive && <span className="badge badge-gray text-[10px]">Inactive</span>}
        </div>
      </div>

      {product.description && (
        <p className="text-xs text-gray-500 mb-4 line-clamp-2">{product.description}</p>
      )}

      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-gray-50 rounded-xl p-2.5 text-center">
          <p className="text-[10px] text-gray-400 font-medium">Rate</p>
          <p className="text-sm font-bold text-gray-900 mt-0.5">{formatCurrency(product.price)}</p>
          <p className="text-[10px] text-gray-400">/{product.unit}</p>
        </div>
        <div className="bg-indigo-50 rounded-xl p-2.5 text-center">
          <p className="text-[10px] text-gray-400 font-medium">GST</p>
          <p className="text-sm font-bold text-indigo-700 mt-0.5">{product.gstRate}%</p>
        </div>
        {product.type === 'PRODUCT' && product.stock !== undefined ? (
          <div className={cn('rounded-xl p-2.5 text-center', product.stock > 5 ? 'bg-success-50' : 'bg-warning-50')}>
            <p className="text-[10px] text-gray-400 font-medium">Stock</p>
            <p className={cn('text-sm font-bold mt-0.5', product.stock > 5 ? 'text-success-700' : 'text-warning-700')}>
              {product.stock}
            </p>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-xl p-2.5 text-center">
            <p className="text-[10px] text-gray-400 font-medium">Category</p>
            <p className="text-xs font-semibold text-gray-700 mt-0.5 truncate">{product.category || '—'}</p>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex gap-1.5">
          <button className="btn btn-ghost btn-sm btn-icon"><Edit2 size={13} /></button>
          <button className="btn btn-ghost btn-sm btn-icon text-danger-500"><Trash2 size={13} /></button>
        </div>
        <button className={cn('btn btn-sm gap-1.5 text-xs', product.isActive ? 'text-success-600' : 'text-gray-400')}>
          {product.isActive ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
          {product.isActive ? 'Active' : 'Inactive'}
        </button>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PRODUCT' | 'SERVICE'>('ALL');
  const [gstFilter, setGstFilter] = useState('ALL');

  const filtered = mockProducts.filter(p => {
    const matchType = filter === 'ALL' || p.type === filter;
    const matchGST = gstFilter === 'ALL' || p.gstRate.toString() === gstFilter;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.hsnSacCode.includes(search);
    return matchType && matchGST && matchSearch;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products & Services</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your product catalog with HSN codes and GST rates</p>
        </div>
        <button className="btn btn-primary btn-sm">
          <Plus size={14} />
          Add Product/Service
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Items', value: mockProducts.length, color: '#4F46E5' },
          { label: 'Services', value: mockProducts.filter(p => p.type === 'SERVICE').length, color: '#7C3AED' },
          { label: 'Products', value: mockProducts.filter(p => p.type === 'PRODUCT').length, color: '#059669' },
          { label: 'Active', value: mockProducts.filter(p => p.isActive).length, color: '#D97706' },
        ].map(s => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-gray-500 font-medium">{s.label}</p>
            <p className="text-2xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input pl-10" placeholder="Search by name or HSN/SAC code..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1">
          {(['ALL', 'SERVICE', 'PRODUCT'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={cn(
              'px-3 py-2 rounded-xl text-sm font-medium transition-all',
              filter === f ? 'bg-gradient-primary text-white' : 'text-gray-500 hover:bg-gray-100'
            )}>
              {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <select className="select w-auto text-sm py-2" value={gstFilter} onChange={e => setGstFilter(e.target.value)}>
          <option value="ALL">All GST Rates</option>
          {[0, 5, 12, 18, 28].map(r => <option key={r} value={r}>{r}%</option>)}
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}

        {/* Add New Card */}
        <button className="border-2 border-dashed border-gray-200 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-indigo-50 flex items-center justify-center transition-all">
            <Plus size={22} className="text-gray-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <p className="text-sm font-medium">Add Product or Service</p>
        </button>
      </div>
    </div>
  );
}
