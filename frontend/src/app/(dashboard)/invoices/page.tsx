'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus, Search, Filter, Download, Eye, Edit2, Trash2,
  Send, FileCheck, MoreVertical, ChevronDown, X,
  CheckCircle2, AlertCircle, Clock, FileText, RefreshCw
} from 'lucide-react';
import { mockInvoices } from '@/lib/mock-data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import type { InvoiceStatus } from '@/lib/types';

const STATUS_TABS: { key: InvoiceStatus | 'ALL'; label: string; count: number }[] = [
  { key: 'ALL', label: 'All', count: 69 },
  { key: 'DRAFT', label: 'Draft', count: 12 },
  { key: 'SENT', label: 'Sent', count: 15 },
  { key: 'PAID', label: 'Paid', count: 28 },
  { key: 'OVERDUE', label: 'Overdue', count: 8 },
  { key: 'PARTIALLY_PAID', label: 'Partial', count: 6 },
];

const statusConfig: Record<string, { label: string; badgeClass: string; icon: React.ElementType; color: string }> = {
  PAID: { label: 'Paid', badgeClass: 'badge-success', icon: CheckCircle2, color: '#059669' },
  SENT: { label: 'Sent', badgeClass: 'badge-primary', icon: Send, color: '#4F46E5' },
  DRAFT: { label: 'Draft', badgeClass: 'badge-gray', icon: FileText, color: '#6B7280' },
  OVERDUE: { label: 'Overdue', badgeClass: 'badge-danger', icon: AlertCircle, color: '#E11D48' },
  PARTIALLY_PAID: { label: 'Partial', badgeClass: 'badge-warning', icon: RefreshCw, color: '#D97706' },
  CANCELLED: { label: 'Cancelled', badgeClass: 'badge-gray', icon: X, color: '#9CA3AF' },
};

export default function InvoicesPage() {
  const [activeTab, setActiveTab] = useState<InvoiceStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = mockInvoices.filter(inv => {
    const matchStatus = activeTab === 'ALL' || inv.status === activeTab;
    const matchSearch = !search ||
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.customer.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const totalSelected = { amount: filtered.reduce((s, i) => s + i.totalAmount, 0), count: filtered.length };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage and track all your invoices</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary btn-sm">
            <Download size={14} />
            Export
          </button>
          <Link href="/invoices/new" className="btn btn-primary btn-sm">
            <Plus size={14} />
            New Invoice
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Invoiced', value: 1297000, color: '#4F46E5', bg: '#EEF2FF' },
          { label: 'Paid', value: 890000, color: '#059669', bg: '#ECFDF5' },
          { label: 'Pending', value: 163205, color: '#D97706', bg: '#FFFBEB' },
          { label: 'Overdue', value: 50445, color: '#E11D48', bg: '#FFF1F2' },
        ].map(item => (
          <div key={item.label} className="card p-4" style={{ borderLeft: `3px solid ${item.color}` }}>
            <p className="text-xs text-gray-500 font-medium">{item.label}</p>
            <p className="text-lg font-bold mt-1" style={{ color: item.color }}>{formatCurrency(item.value)}</p>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="card p-4">
        {/* Status Tabs */}
        <div className="flex gap-1 overflow-x-auto scrollbar-hide mb-4 pb-1">
          {STATUS_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={cn(
                'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex-shrink-0',
                activeTab === tab.key
                  ? 'bg-gradient-primary text-white shadow-glow'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
              )}
            >
              {tab.label}
              <span className={cn(
                'text-[10px] font-bold px-1.5 py-0.5 rounded-full',
                activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
              )}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search & Filter Row */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input pl-10"
              placeholder="Search by invoice number, customer..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary btn-sm gap-2">
            <Filter size={14} />
            Filter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th><input type="checkbox" className="rounded" /></th>
                <th>Invoice #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Balance Due</th>
                <th>Status</th>
                <th>e-Invoice</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-16 text-center text-gray-400">
                    <FileText size={40} className="mx-auto mb-3 opacity-30" />
                    <p className="font-medium text-sm">No invoices found</p>
                    <p className="text-xs mt-1">Try adjusting your search or filters</p>
                    <Link href="/invoices/new" className="btn btn-primary btn-sm mt-4 inline-flex">
                      <Plus size={14} />Create Invoice
                    </Link>
                  </td>
                </tr>
              ) : (
                filtered.map(inv => {
                  const s = statusConfig[inv.status] || statusConfig.DRAFT;
                  const isOverdue = inv.status === 'OVERDUE';
                  return (
                    <tr key={inv.id} className={isOverdue ? '!bg-danger-50/30' : ''}>
                      <td><input type="checkbox" className="rounded" /></td>
                      <td>
                        <Link href={`/invoices/${inv.id}`} className="font-mono text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline">
                          {inv.invoiceNumber}
                        </Link>
                      </td>
                      <td>
                        <div>
                          <p className="font-semibold text-sm text-gray-800">{inv.customer.name}</p>
                          <p className="text-xs text-gray-400">{inv.customer.email}</p>
                          {inv.customer.gstin && (
                            <p className="text-[10px] text-gray-400 font-mono">{inv.customer.gstin}</p>
                          )}
                        </div>
                      </td>
                      <td className="text-sm text-gray-500 whitespace-nowrap">{formatDate(inv.invoiceDate)}</td>
                      <td className={cn('text-sm whitespace-nowrap', isOverdue ? 'text-danger-600 font-semibold' : 'text-gray-500')}>
                        {formatDate(inv.dueDate)}
                      </td>
                      <td>
                        <p className="font-bold text-gray-900">{formatCurrency(inv.totalAmount)}</p>
                        <p className="text-xs text-gray-400">
                          {inv.gstType === 'IGST' ? 'IGST' : 'CGST+SGST'}:{' '}
                          {formatCurrency(inv.totalTax)}
                        </p>
                      </td>
                      <td>
                        {inv.balanceDue > 0 ? (
                          <span className="text-danger-600 font-semibold text-sm">{formatCurrency(inv.balanceDue)}</span>
                        ) : (
                          <span className="text-success-600 font-semibold text-sm">Cleared</span>
                        )}
                      </td>
                      <td>
                        <span className={cn('badge', s.badgeClass)}>
                          <s.icon size={10} />
                          {s.label}
                        </span>
                      </td>
                      <td>
                        {inv.irn ? (
                          <span className="badge badge-success text-[10px]">
                            <FileCheck size={9} />
                            IRN
                          </span>
                        ) : (
                          <span className="badge badge-gray text-[10px]">Pending</span>
                        )}
                      </td>
                      <td>
                        <div className="flex items-center gap-1">
                          <Link href={`/invoices/${inv.id}`} className="btn btn-ghost btn-icon btn-sm p-1.5">
                            <Eye size={14} />
                          </Link>
                          <button className="btn btn-ghost btn-icon btn-sm p-1.5">
                            <Edit2 size={14} />
                          </button>
                          <div className="relative">
                            <button
                              onClick={() => setOpenMenu(openMenu === inv.id ? null : inv.id)}
                              className="btn btn-ghost btn-icon btn-sm p-1.5"
                            >
                              <MoreVertical size={14} />
                            </button>
                            {openMenu === inv.id && (
                              <>
                                <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                                <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-modal border border-gray-100 z-50 overflow-hidden animate-scale-in">
                                  {[
                                    { label: 'View Invoice', icon: Eye },
                                    { label: 'Edit Invoice', icon: Edit2 },
                                    { label: 'Send Email', icon: Send },
                                    { label: 'Download PDF', icon: Download },
                                    ...(inv.status !== 'PAID' ? [{ label: 'Record Payment', icon: CheckCircle2 }] : []),
                                    ...(inv.status === 'SENT' && !inv.irn ? [{ label: 'Generate e-Invoice', icon: FileCheck }] : []),
                                  ].map(action => (
                                    <button
                                      key={action.label}
                                      onClick={() => setOpenMenu(null)}
                                      className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                      <action.icon size={14} className="text-gray-400" />
                                      {action.label}
                                    </button>
                                  ))}
                                  <div className="border-t border-gray-100">
                                    <button className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-danger-600 hover:bg-danger-50 transition-colors">
                                      <Trash2 size={14} />
                                      Delete Invoice
                                    </button>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-100 bg-gray-50/50">
          <p className="text-xs text-gray-500">
            Showing <strong>{filtered.length}</strong> of <strong>69</strong> invoices
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3, '...', 14].map((p, i) => (
              <button
                key={i}
                className={cn(
                  'w-8 h-8 rounded-lg text-xs font-medium transition-all',
                  p === 1 ? 'bg-gradient-primary text-white' : 'text-gray-500 hover:bg-gray-100'
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
