'use client';

import { useState } from 'react';
import {
  Plus, Search, Users, Mail, Phone, Building2,
  MoreVertical, Eye, Edit2, Trash2, TrendingUp,
  FileText, AlertCircle, CheckCircle2, Grid, List
} from 'lucide-react';
import { mockCustomers } from '@/lib/mock-data';
import { formatCurrency, initials, getAvatarColor, cn } from '@/lib/utils';
import type { Customer } from '@/lib/types';

function CustomerCard({ customer }: { customer: Customer }) {
  return (
    <div className="card-hover p-5 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ backgroundColor: getAvatarColor(customer.name) }}
          >
            {initials(customer.name)}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm">{customer.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">{customer.email}</p>
            {customer.gstin && (
              <p className="text-[10px] text-gray-400 font-mono mt-0.5">{customer.gstin}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className={cn('badge text-[10px]', customer.type === 'B2B' ? 'badge-primary' : 'badge-gray')}>
            {customer.type}
          </span>
          <button className="btn btn-ghost btn-icon p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-[10px] text-gray-400 font-medium">Total Revenue</p>
          <p className="text-sm font-bold text-indigo-700 mt-0.5">{formatCurrency(customer.totalRevenue)}</p>
        </div>
        <div className={cn('rounded-xl p-3', customer.outstandingBalance > 0 ? 'bg-danger-50' : 'bg-success-50')}>
          <p className="text-[10px] text-gray-400 font-medium">Outstanding</p>
          <p className={cn('text-sm font-bold mt-0.5', customer.outstandingBalance > 0 ? 'text-danger-600' : 'text-success-600')}>
            {customer.outstandingBalance > 0 ? formatCurrency(customer.outstandingBalance) : 'Clear'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <FileText size={11} />
          {customer.invoiceCount} invoices
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin size={11} />
          {customer.address.city}
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-ghost btn-icon p-1.5">
            <Eye size={13} />
          </button>
          <button className="btn btn-ghost btn-icon p-1.5">
            <Edit2 size={13} />
          </button>
        </div>
      </div>

      {customer.tags.length > 0 && (
        <div className="flex gap-1.5 mt-3 flex-wrap">
          {customer.tags.map(tag => (
            <span key={tag} className="badge badge-purple text-[10px]">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}

// Need to import MapPin
import { MapPin } from 'lucide-react';

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'ALL' | 'B2B' | 'B2C'>('ALL');

  const filtered = mockCustomers.filter(c => {
    const matchFilter = filter === 'ALL' || c.type === filter;
    const matchSearch = !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.gstin && c.gstin.includes(search.toUpperCase()));
    return matchFilter && matchSearch;
  });

  const totalRevenue = mockCustomers.reduce((s, c) => s + c.totalRevenue, 0);
  const totalOutstanding = mockCustomers.reduce((s, c) => s + c.outstandingBalance, 0);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your customer relationships</p>
        </div>
        <button className="btn btn-primary btn-sm">
          <Plus size={14} />
          Add Customer
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', value: mockCustomers.length, suffix: '', color: '#4F46E5', icon: Users },
          { label: 'Total Revenue', value: formatCurrency(totalRevenue), suffix: '', color: '#059669', icon: TrendingUp },
          { label: 'Outstanding', value: formatCurrency(totalOutstanding), suffix: '', color: '#E11D48', icon: AlertCircle },
          { label: 'Active', value: mockCustomers.filter(c => c.isActive).length, suffix: '', color: '#D97706', icon: CheckCircle2 },
        ].map(stat => (
          <div key={stat.label} className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: stat.color + '18' }}>
              <stat.icon size={18} style={{ color: stat.color }} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
              <p className="text-base font-bold text-gray-900 mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-10"
            placeholder="Search customers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1">
          {(['ALL', 'B2B', 'B2C'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                filter === f ? 'bg-gradient-primary text-white' : 'text-gray-500 hover:bg-gray-100'
              )}
            >
              {f === 'ALL' ? 'All' : f}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <button onClick={() => setView('grid')} className={cn('btn btn-ghost btn-icon', view === 'grid' && 'bg-indigo-100 text-indigo-700')}>
            <Grid size={16} />
          </button>
          <button onClick={() => setView('list')} className={cn('btn btn-ghost btn-icon', view === 'list' && 'bg-indigo-100 text-indigo-700')}>
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Customer Grid */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(c => <CustomerCard key={c.id} customer={c} />)}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>GSTIN</th>
                <th>Type</th>
                <th>Invoices</th>
                <th>Revenue</th>
                <th>Outstanding</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ backgroundColor: getAvatarColor(c.name) }}>
                        {initials(c.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{c.name}</p>
                        <p className="text-xs text-gray-400">{c.address.city}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="text-sm text-gray-600">{c.email}</p>
                    <p className="text-xs text-gray-400">{c.phone}</p>
                  </td>
                  <td className="font-mono text-xs text-gray-500">{c.gstin || '—'}</td>
                  <td>
                    <span className={cn('badge text-[11px]', c.type === 'B2B' ? 'badge-primary' : 'badge-gray')}>
                      {c.type}
                    </span>
                  </td>
                  <td className="text-sm text-gray-600">{c.invoiceCount}</td>
                  <td className="font-semibold text-sm text-gray-900">{formatCurrency(c.totalRevenue)}</td>
                  <td>
                    {c.outstandingBalance > 0 ? (
                      <span className="text-danger-600 font-semibold text-sm">{formatCurrency(c.outstandingBalance)}</span>
                    ) : (
                      <span className="text-success-600 text-sm">Clear</span>
                    )}
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-icon btn-sm p-1.5"><Eye size={13} /></button>
                      <button className="btn btn-ghost btn-icon btn-sm p-1.5"><Edit2 size={13} /></button>
                      <button className="btn btn-ghost btn-icon btn-sm p-1.5 text-danger-500"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
