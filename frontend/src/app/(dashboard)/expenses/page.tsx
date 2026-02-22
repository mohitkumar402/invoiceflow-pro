'use client';

import { useState } from 'react';
import {
  Plus, Search, Upload, Filter, Repeat, Calendar,
  TrendingDown, Tag, Receipt, Edit2, Trash2, MoreVertical
} from 'lucide-react';
import { mockExpenses } from '@/lib/mock-data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import type { ExpenseCategory } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CATEGORY_CONFIG: Record<ExpenseCategory, { label: string; color: string; bg: string }> = {
  TRAVEL: { label: 'Travel', color: '#4F46E5', bg: '#EEF2FF' },
  FOOD: { label: 'Food & Entertainment', color: '#D97706', bg: '#FFFBEB' },
  OFFICE: { label: 'Office', color: '#059669', bg: '#ECFDF5' },
  SOFTWARE: { label: 'Software & SaaS', color: '#7C3AED', bg: '#F5F3FF' },
  MARKETING: { label: 'Marketing', color: '#E11D48', bg: '#FFF1F2' },
  SALARY: { label: 'Salary', color: '#0891B2', bg: '#ECFEFF' },
  UTILITIES: { label: 'Utilities', color: '#DC2626', bg: '#FEF2F2' },
  OTHER: { label: 'Other', color: '#6B7280', bg: '#F9FAFB' },
};

const chartData = [
  { month: 'Oct', amount: 48000 },
  { month: 'Nov', amount: 61000 },
  { month: 'Dec', amount: 72000 },
  { month: 'Jan', amount: 68000 },
  { month: 'Feb', amount: 87310 },
];

export default function ExpensesPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = mockExpenses.filter(e => {
    const matchCat = catFilter === 'ALL' || e.category === catFilter;
    const matchSearch = !search || e.title.toLowerCase().includes(search.toLowerCase()) || (e.vendor || '').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalExpenses = mockExpenses.reduce((s, e) => s + e.totalAmount, 0);
  const totalGST = mockExpenses.reduce((s, e) => s + (e.gstAmount || 0), 0);

  const byCategory = Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => ({
    label: cfg.label,
    amount: mockExpenses.filter(e => e.category === key).reduce((s, e) => s + e.totalAmount, 0),
    color: cfg.color,
  })).filter(c => c.amount > 0);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage all business expenses</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary btn-sm">
            <Upload size={14} />
            Import
          </button>
          <button onClick={() => setShowAddModal(true)} className="btn btn-primary btn-sm">
            <Plus size={14} />
            Add Expense
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'This Month', value: totalExpenses, color: '#E11D48', change: '+12%' },
          { label: 'GST Input Credit', value: totalGST, color: '#4F46E5', change: 'Claimable' },
          { label: 'Recurring', value: mockExpenses.filter(e => e.isRecurring).reduce((s, e) => s + e.totalAmount, 0), color: '#7C3AED', change: 'Monthly' },
          { label: 'One-time', value: mockExpenses.filter(e => !e.isRecurring).reduce((s, e) => s + e.totalAmount, 0), color: '#059669', change: 'Ad-hoc' },
        ].map(s => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-gray-500 font-medium">{s.label}</p>
            <p className="text-xl font-bold mt-1" style={{ color: s.color }}>{formatCurrency(s.value)}</p>
            <p className="text-xs text-gray-400 mt-1">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Trend Chart */}
        <div className="card p-5 xl:col-span-2">
          <h3 className="text-base font-bold text-gray-900 mb-4">Expense Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: any) => [formatCurrency(v), 'Expenses']} />
              <Bar dataKey="amount" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* By Category */}
        <div className="card p-5">
          <h3 className="text-base font-bold text-gray-900 mb-4">By Category</h3>
          <div className="space-y-3">
            {byCategory.sort((a, b) => b.amount - a.amount).map(cat => (
              <div key={cat.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 font-medium">{cat.label}</span>
                  <span className="font-bold text-gray-900">{formatCurrency(cat.amount)}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(cat.amount / totalExpenses * 100).toFixed(0)}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input pl-10" placeholder="Search expenses..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="select w-auto text-sm" value={catFilter} onChange={e => setCatFilter(e.target.value as any)}>
          <option value="ALL">All Categories</option>
          {Object.entries(CATEGORY_CONFIG).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <button className="btn btn-secondary btn-sm">
          <Calendar size={14} />
          This Month
        </button>
      </div>

      {/* Expense Table */}
      <div className="card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Expense</th>
              <th>Category</th>
              <th>Vendor</th>
              <th>Date</th>
              <th>Amount</th>
              <th>GST</th>
              <th>Payment</th>
              <th>Type</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(expense => {
              const cat = CATEGORY_CONFIG[expense.category];
              return (
                <tr key={expense.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: cat.bg }}>
                        <Receipt size={15} style={{ color: cat.color }} />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{expense.title}</p>
                        {expense.notes && <p className="text-xs text-gray-400">{expense.notes}</p>}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge text-[11px]" style={{ backgroundColor: cat.bg, color: cat.color }}>
                      <Tag size={9} />
                      {cat.label}
                    </span>
                  </td>
                  <td className="text-sm text-gray-600">{expense.vendor || '—'}</td>
                  <td className="text-sm text-gray-500 whitespace-nowrap">{formatDate(expense.date)}</td>
                  <td>
                    <p className="font-bold text-gray-900">{formatCurrency(expense.totalAmount)}</p>
                    {expense.gstAmount && <p className="text-xs text-gray-400">Base: {formatCurrency(expense.amount)}</p>}
                  </td>
                  <td>
                    {expense.gstAmount ? (
                      <span className="badge badge-primary text-[11px]">{formatCurrency(expense.gstAmount)}</span>
                    ) : '—'}
                  </td>
                  <td>
                    <span className="badge badge-gray text-[11px]">{expense.paymentMethod.replace('_', ' ')}</span>
                  </td>
                  <td>
                    {expense.isRecurring ? (
                      <span className="badge badge-purple text-[11px]">
                        <Repeat size={9} />
                        {expense.recurringPeriod}
                      </span>
                    ) : (
                      <span className="badge badge-gray text-[11px]">One-time</span>
                    )}
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-icon btn-sm p-1.5"><Edit2 size={13} /></button>
                      <button className="btn btn-ghost btn-icon btn-sm p-1.5 text-danger-500"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
