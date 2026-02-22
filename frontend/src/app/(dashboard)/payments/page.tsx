'use client';

import { useState } from 'react';
import {
  Plus, Search, CreditCard, CheckCircle2, Clock,
  TrendingUp, IndianRupee, ArrowUpRight, ExternalLink,
  Filter, Download, AlertCircle
} from 'lucide-react';
import { mockPayments, mockInvoices } from '@/lib/mock-data';
import { formatCurrency, formatDateTime, cn } from '@/lib/utils';

const METHOD_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  UPI: { label: 'UPI', color: '#059669', bg: '#ECFDF5' },
  BANK_TRANSFER: { label: 'Bank Transfer', color: '#4F46E5', bg: '#EEF2FF' },
  CREDIT_CARD: { label: 'Credit Card', color: '#7C3AED', bg: '#F5F3FF' },
  DEBIT_CARD: { label: 'Debit Card', color: '#0891B2', bg: '#ECFEFF' },
  CASH: { label: 'Cash', color: '#D97706', bg: '#FFFBEB' },
  CHEQUE: { label: 'Cheque', color: '#6B7280', bg: '#F9FAFB' },
  NETBANKING: { label: 'Net Banking', color: '#E11D48', bg: '#FFF1F2' },
};

// Pending invoices (not fully paid)
const pendingInvoices = mockInvoices.filter(i => i.status !== 'PAID' && i.status !== 'DRAFT' && i.status !== 'CANCELLED');

export default function PaymentsPage() {
  const [search, setSearch] = useState('');
  const [showRecordModal, setShowRecordModal] = useState(false);

  const totalCollected = mockPayments.filter(p => p.status === 'SUCCESS').reduce((s, p) => s + p.amount, 0);
  const pendingAmount = pendingInvoices.reduce((s, i) => s + i.balanceDue, 0);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage all payment transactions</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary btn-sm"><Download size={14} />Export</button>
          <button onClick={() => setShowRecordModal(true)} className="btn btn-primary btn-sm">
            <Plus size={14} />
            Record Payment
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Collected', value: totalCollected, color: '#059669', icon: CheckCircle2, bg: '#ECFDF5' },
          { label: 'Pending Collection', value: pendingAmount, color: '#D97706', icon: Clock, bg: '#FFFBEB' },
          { label: 'Overdue Amount', value: 50445, color: '#E11D48', icon: AlertCircle, bg: '#FFF1F2' },
          { label: 'Transactions', value: mockPayments.length, color: '#4F46E5', icon: CreditCard, bg: '#EEF2FF', isCount: true },
        ].map(s => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: s.bg }}>
              <s.icon size={20} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{s.label}</p>
              <p className="text-lg font-bold mt-0.5" style={{ color: s.color }}>
                {s.isCount ? s.value : formatCurrency(s.value as number)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pending Payments - Action Required */}
      {pendingInvoices.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900">Awaiting Payment</h3>
            <span className="badge badge-warning">{pendingInvoices.length} invoices</span>
          </div>
          <div className="space-y-3">
            {pendingInvoices.map(inv => (
              <div key={inv.id} className={cn(
                'flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-card',
                inv.status === 'OVERDUE' ? 'bg-danger-50 border-danger-200' : 'bg-gray-50 border-gray-100'
              )}>
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                  inv.status === 'OVERDUE' ? 'bg-danger-100' : 'bg-indigo-100'
                )}>
                  {inv.status === 'OVERDUE'
                    ? <AlertCircle size={18} className="text-danger-600" />
                    : <Clock size={18} className="text-indigo-600" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-sm text-gray-900 font-mono">{inv.invoiceNumber}</p>
                    {inv.status === 'OVERDUE' && (
                      <span className="badge badge-danger text-[10px]">Overdue</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{inv.customer.name} · Due: {inv.dueDate}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={cn('font-bold', inv.status === 'OVERDUE' ? 'text-danger-600' : 'text-gray-900')}>
                    {formatCurrency(inv.balanceDue)}
                  </p>
                  <p className="text-xs text-gray-400">of {formatCurrency(inv.totalAmount)}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button className="btn btn-secondary btn-sm text-xs">Send Reminder</button>
                  <button className="btn btn-success btn-sm text-xs" onClick={() => setShowRecordModal(true)}>
                    <CheckCircle2 size={12} />
                    Record
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment History */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
          <h3 className="text-base font-bold text-gray-900">Payment History</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input pl-9 text-sm py-2"
              placeholder="Search payments..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: '200px' }}
            />
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Customer</th>
              <th>Invoice</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {mockPayments.map(pay => {
              const method = METHOD_CONFIG[pay.method] || METHOD_CONFIG.BANK_TRANSFER;
              return (
                <tr key={pay.id}>
                  <td>
                    <div>
                      <p className="font-mono text-xs font-bold text-gray-700">{pay.transactionId || 'N/A'}</p>
                      {pay.reference && <p className="text-[10px] text-gray-400">{pay.reference}</p>}
                    </div>
                  </td>
                  <td>
                    <p className="font-semibold text-sm text-gray-800">{pay.customerName}</p>
                  </td>
                  <td>
                    <span className="font-mono text-xs text-indigo-600 font-semibold">{pay.invoiceNumber}</span>
                  </td>
                  <td>
                    <p className="font-bold text-gray-900">{formatCurrency(pay.amount)}</p>
                  </td>
                  <td>
                    <span className="badge text-[11px]" style={{ backgroundColor: method.bg, color: method.color }}>
                      {method.label}
                    </span>
                  </td>
                  <td>
                    <span className={cn('badge', pay.status === 'SUCCESS' ? 'badge-success' : pay.status === 'FAILED' ? 'badge-danger' : 'badge-warning')}>
                      {pay.status}
                    </span>
                  </td>
                  <td className="text-xs text-gray-500 whitespace-nowrap">{formatDateTime(pay.paidAt)}</td>
                  <td>
                    <button className="btn btn-ghost btn-icon btn-sm p-1.5">
                      <ExternalLink size={13} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Record Payment Modal */}
      {showRecordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowRecordModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-modal w-full max-w-md p-6 animate-scale-in">
            <h2 className="text-xl font-bold text-gray-900 mb-5">Record Payment</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Invoice</label>
                <select className="select">
                  <option value="">Select invoice...</option>
                  {pendingInvoices.map(i => (
                    <option key={i.id} value={i.id}>{i.invoiceNumber} - {i.customer.name} ({formatCurrency(i.balanceDue)})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Amount (₹)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">₹</span>
                    <input type="number" className="input pl-7" placeholder="0.00" />
                  </div>
                </div>
                <div>
                  <label className="label">Date</label>
                  <input type="date" className="input" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
              </div>
              <div>
                <label className="label">Payment Method</label>
                <select className="select">
                  {Object.entries(METHOD_CONFIG).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Transaction Reference</label>
                <input className="input" placeholder="UPI/NEFT/Cheque number..." />
              </div>
              <div>
                <label className="label">Notes</label>
                <textarea className="input resize-none" rows={2} placeholder="Optional notes..." />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowRecordModal(false)} className="btn btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => setShowRecordModal(false)} className="btn btn-primary flex-1 justify-center">
                <CheckCircle2 size={14} />
                Record Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
