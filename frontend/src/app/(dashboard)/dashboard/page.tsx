'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp, TrendingDown, FileText, Users, IndianRupee,
  AlertCircle, ArrowUpRight, Plus, Clock, CheckCircle2,
  Send, RefreshCw, MoreVertical, Eye, Download
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { mockDashboardStats, mockRevenueData, mockInvoices, mockCustomers } from '@/lib/mock-data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { useApi } from '@/hooks/useApi';
import { dashboardApi, invoicesApi } from '@/lib/api';

// ===== STAT CARD =====
function StatCard({
  label, value, growth, icon: Icon, color, prefix = '₹', isCount = false, delay = 0
}: {
  label: string; value: number; growth: number; icon: React.ElementType;
  color: string; prefix?: string; isCount?: boolean; delay?: number;
}) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) { setDisplayed(value); clearInterval(interval); }
        else setDisplayed(Math.floor(current));
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  const isPositive = growth >= 0;

  return (
    <div className="card p-5 flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1.5 animate-count-up">
            {isCount
              ? displayed.toLocaleString('en-IN')
              : formatCurrency(displayed)
            }
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: color + '18' }}>
          <Icon size={20} style={{ color }} />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <div className={cn(
          'flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold',
          isPositive ? 'bg-success-100 text-success-700' : 'bg-danger-100 text-danger-600'
        )}>
          {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(growth)}%
        </div>
        <span className="text-xs text-gray-400">vs last month</span>
      </div>
    </div>
  );
}

// ===== CUSTOM TOOLTIP =====
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl shadow-modal border border-gray-100 p-3 min-w-[160px]">
      <p className="text-xs font-semibold text-gray-600 mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-xs text-gray-500 capitalize">{p.dataKey}</span>
          </div>
          <span className="text-xs font-semibold text-gray-900">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

// ===== STATUS CONFIG =====
const statusConfig: Record<string, { label: string; className: string; icon: React.ElementType; iconColor: string }> = {
  PAID: { label: 'Paid', className: 'badge-success', icon: CheckCircle2, iconColor: '#059669' },
  SENT: { label: 'Sent', className: 'badge-primary', icon: Send, iconColor: '#4F46E5' },
  DRAFT: { label: 'Draft', className: 'badge-gray', icon: FileText, iconColor: '#6B7280' },
  OVERDUE: { label: 'Overdue', className: 'badge-danger', icon: AlertCircle, iconColor: '#E11D48' },
  PARTIALLY_PAID: { label: 'Partial', className: 'badge-warning', icon: RefreshCw, iconColor: '#D97706' },
  CANCELLED: { label: 'Cancelled', className: 'badge-gray', icon: FileText, iconColor: '#9CA3AF' },
};

const PIE_COLORS = ['#059669', '#4F46E5', '#9CA3AF', '#E11D48', '#D97706'];

export default function DashboardPage() {
  // Try real API first, fallback to mock data if backend not running
  const { data: apiStats } = useApi(
    () => dashboardApi.getStats(),
    mockDashboardStats
  );
  const { data: apiInvoices } = useApi(
    () => invoicesApi.getAll({ limit: 5 }).then(r => r.data || r),
    mockInvoices
  );
  const stats = apiStats || mockDashboardStats;
  const recentInvoices = (apiInvoices as any[]) || mockInvoices;

  const invoiceStatusData = [
    { name: 'Paid', value: 28, amount: 890000 },
    { name: 'Sent', value: 15, amount: 163205 },
    { name: 'Draft', value: 12, amount: 95000 },
    { name: 'Overdue', value: 8, amount: 50445 },
    { name: 'Partial', value: 6, amount: 31360 },
  ];

  const topCustomers = mockCustomers.sort((a, b) => b.totalRevenue - a.totalRevenue).slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Welcome back, Mohit! Here&apos;s what&apos;s happening today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/reports" className="btn btn-secondary btn-sm">
            <Download size={14} />
            Export Report
          </Link>
          <Link href="/invoices/new" className="btn btn-primary btn-sm">
            <Plus size={14} />
            New Invoice
          </Link>
        </div>
      </div>

      {/* Alert: Overdue invoices */}
      {stats.overdueAmount > 0 && (
        <div className="flex items-center gap-3 p-4 bg-danger-50 border border-danger-200 rounded-2xl">
          <div className="w-9 h-9 rounded-xl bg-danger-100 flex items-center justify-center flex-shrink-0">
            <AlertCircle size={18} className="text-danger-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-danger-800">
              {formatCurrency(stats.overdueAmount)} overdue across 2 invoices
            </p>
            <p className="text-xs text-danger-600 mt-0.5">
              Payment reminders have been sent automatically.
            </p>
          </div>
          <Link href="/invoices?status=OVERDUE" className="btn btn-sm text-danger-600 border border-danger-200 bg-white hover:bg-danger-50 flex-shrink-0">
            View Overdue
          </Link>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={stats.totalRevenue} growth={stats.revenueGrowth} icon={IndianRupee} color="#4F46E5" delay={0} />
        <StatCard label="Pending Payments" value={stats.pendingPayments} growth={-5.2} icon={Clock} color="#D97706" delay={100} />
        <StatCard label="Total Invoices" value={stats.totalInvoices} growth={stats.invoicesGrowth} icon={FileText} color="#059669" isCount delay={200} />
        <StatCard label="Total Customers" value={stats.totalCustomers} growth={stats.customersGrowth} icon={Users} color="#8B5CF6" isCount delay={300} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-gray-900">Revenue Overview</h3>
              <p className="text-xs text-gray-400 mt-0.5">Last 7 months performance</p>
            </div>
            <div className="flex gap-3 text-xs">
              {[
                { label: 'Revenue', color: '#4F46E5' },
                { label: 'Expenses', color: '#F43F5E' },
                { label: 'Profit', color: '#10B981' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={mockRevenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                {[
                  { id: 'colorRevenue', color: '#4F46E5' },
                  { id: 'colorExpenses', color: '#F43F5E' },
                  { id: 'colorProfit', color: '#10B981' },
                ].map(({ id, color }) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={2.5} fill="url(#colorRevenue)" dot={false} />
              <Area type="monotone" dataKey="expenses" stroke="#F43F5E" strokeWidth={2} fill="url(#colorExpenses)" dot={false} />
              <Area type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} fill="url(#colorProfit)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Invoice Status Pie */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="text-base font-bold text-gray-900">Invoice Status</h3>
            <p className="text-xs text-gray-400 mt-0.5">All time breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={invoiceStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {invoiceStatusData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any, name: any) => [`${v} invoices`, name]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {invoiceStatusData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: PIE_COLORS[i] }} />
                  <span className="text-xs text-gray-600">{item.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-gray-900">{item.value}</span>
                  <span className="text-xs text-gray-400">{formatCurrency(item.amount)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Recent Invoices */}
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-50">
            <h3 className="text-base font-bold text-gray-900">Recent Invoices</h3>
            <Link href="/invoices" className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {mockInvoices.slice(0, 5).map((inv) => {
                  const s = statusConfig[inv.status] || statusConfig.DRAFT;
                  return (
                    <tr key={inv.id}>
                      <td>
                        <span className="font-mono text-xs font-semibold text-indigo-600">{inv.invoiceNumber}</span>
                      </td>
                      <td>
                        <div>
                          <p className="font-medium text-gray-800 text-sm">{inv.customer.name}</p>
                          <p className="text-xs text-gray-400">{inv.customer.email}</p>
                        </div>
                      </td>
                      <td className="text-sm text-gray-500">{formatDate(inv.invoiceDate)}</td>
                      <td>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{formatCurrency(inv.totalAmount)}</p>
                          {inv.balanceDue > 0 && inv.status !== 'DRAFT' && (
                            <p className="text-xs text-danger-500">Due: {formatCurrency(inv.balanceDue)}</p>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={cn('badge', s.className)}>
                          <s.icon size={10} />
                          {s.label}
                        </span>
                      </td>
                      <td>
                        <Link href={`/invoices/${inv.id}`} className="btn btn-ghost btn-sm btn-icon">
                          <Eye size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Customers */}
        <div className="card">
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-50">
            <h3 className="text-base font-bold text-gray-900">Top Customers</h3>
            <Link href="/customers" className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="p-4 space-y-3">
            {topCustomers.map((customer, i) => (
              <div key={customer.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ background: ['#4F46E5', '#059669', '#D97706', '#8B5CF6'][i % 4] }}>
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{customer.name}</p>
                  <p className="text-xs text-gray-400">{customer.invoiceCount} invoices</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-gray-900">{formatCurrency(customer.totalRevenue)}</p>
                  {customer.outstandingBalance > 0 && (
                    <p className="text-xs text-danger-500">{formatCurrency(customer.outstandingBalance)} due</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="px-4 pb-4 grid grid-cols-2 gap-3">
            <div className="bg-success-50 rounded-xl p-3">
              <p className="text-xs text-success-600 font-medium">Collection Rate</p>
              <p className="text-xl font-bold text-success-700 mt-0.5">{stats.collectionRate}%</p>
            </div>
            <div className="bg-indigo-50 rounded-xl p-3">
              <p className="text-xs text-indigo-600 font-medium">Avg Invoice</p>
              <p className="text-xl font-bold text-indigo-700 mt-0.5">{formatCurrency(stats.avgInvoiceValue)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
