'use client';

import { useState } from 'react';
import {
  Download, FileSpreadsheet, BarChart3, PieChart,
  TrendingUp, TrendingDown, Calendar, ChevronDown,
  FileCheck, AlertCircle, CheckCircle2, ArrowUpRight
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RPieChart, Pie, Cell
} from 'recharts';
import { mockRevenueData, mockInvoices } from '@/lib/mock-data';
import { formatCurrency, cn } from '@/lib/utils';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const gstSummary = {
  taxableValue: 1120000,
  igst: 25200,
  cgst: 89280,
  sgst: 89280,
  cess: 0,
  totalTax: 203760,
};

const b2bData = mockInvoices.filter(i => i.customer.gstin && i.status !== 'DRAFT');

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'gstr1' | 'pl' | 'tds'>('overview');
  const [selectedMonth, setSelectedMonth] = useState('Feb 2024');

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & GST</h1>
          <p className="text-sm text-gray-500 mt-0.5">Financial reports, GST returns, and compliance</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary btn-sm">
            <Calendar size={14} />
            {selectedMonth}
            <ChevronDown size={13} />
          </button>
          <button className="btn btn-primary btn-sm">
            <Download size={14} />
            Export All
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-card w-fit">
        {[
          { key: 'overview', label: 'Overview', icon: BarChart3 },
          { key: 'gstr1', label: 'GSTR-1', icon: FileCheck },
          { key: 'pl', label: 'P&L Statement', icon: TrendingUp },
          { key: 'tds', label: 'TDS Report', icon: FileSpreadsheet },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all',
              activeTab === tab.key
                ? 'bg-gradient-primary text-white shadow-glow'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            )}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-5">
          {/* KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Revenue', value: 1297000, change: '+23.5%', positive: true },
              { label: 'Total Expenses', value: 87310, change: '+12%', positive: false },
              { label: 'Net Profit', value: 1209690, change: '+25.1%', positive: true },
              { label: 'GST Liability', value: 203760, change: '', positive: true },
            ].map(kpi => (
              <div key={kpi.label} className="card p-4">
                <p className="text-xs text-gray-500 font-medium">{kpi.label}</p>
                <p className="text-xl font-bold text-gray-900 mt-1">{formatCurrency(kpi.value)}</p>
                {kpi.change && (
                  <div className={cn('flex items-center gap-1 mt-1.5 text-xs font-semibold', kpi.positive ? 'text-success-600' : 'text-danger-600')}>
                    {kpi.positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {kpi.change}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Revenue vs Expenses */}
          <div className="card p-5">
            <h3 className="text-base font-bold text-gray-900 mb-4">Revenue vs Expenses vs Profit (7 Months)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={mockRevenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: any) => [formatCurrency(v)]} />
                <Bar dataKey="revenue" fill="#4F46E5" radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="expenses" fill="#F43F5E" radius={[4, 4, 0, 0]} name="Expenses" />
                <Bar dataKey="profit" fill="#10B981" radius={[4, 4, 0, 0]} name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Export Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'GSTR-1 Export', desc: 'B2B, B2C, HSN Summary', color: '#4F46E5', format: 'JSON/Excel' },
              { label: 'P&L Statement', desc: 'Profit & Loss account', color: '#059669', format: 'PDF/Excel' },
              { label: 'Sales Register', desc: 'All invoice details', color: '#D97706', format: 'Excel/CSV' },
              { label: 'TDS Certificate', desc: 'Section 194-C/J', color: '#7C3AED', format: 'PDF' },
            ].map(exp => (
              <button key={exp.label} className="card-hover p-4 text-left group">
                <div className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center" style={{ backgroundColor: exp.color + '18' }}>
                  <Download size={18} style={{ color: exp.color }} />
                </div>
                <p className="font-bold text-sm text-gray-900">{exp.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{exp.desc}</p>
                <p className="text-xs font-medium mt-2 flex items-center gap-1" style={{ color: exp.color }}>
                  Export {exp.format}
                  <ArrowUpRight size={11} />
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* GSTR-1 Tab */}
      {activeTab === 'gstr1' && (
        <div className="space-y-5">
          {/* GST Summary */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-gray-900">GSTR-1 Summary — February 2024</h3>
                <p className="text-xs text-gray-400 mt-0.5">Filing period: 01 Feb 2024 to 29 Feb 2024</p>
              </div>
              <div className="flex gap-3">
                <button className="btn btn-secondary btn-sm">
                  <Download size={14} />
                  Download JSON
                </button>
                <button className="btn btn-primary btn-sm">
                  <FileCheck size={14} />
                  File on Portal
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-5">
              {[
                { label: 'Taxable Value', value: gstSummary.taxableValue, color: '#1E293B' },
                { label: 'IGST', value: gstSummary.igst, color: '#4F46E5' },
                { label: 'CGST', value: gstSummary.cgst, color: '#7C3AED' },
                { label: 'SGST', value: gstSummary.sgst, color: '#059669' },
                { label: 'Cess', value: gstSummary.cess, color: '#D97706' },
                { label: 'Total Tax', value: gstSummary.totalTax, color: '#E11D48' },
              ].map(g => (
                <div key={g.label} className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-[10px] text-gray-400 font-medium">{g.label}</p>
                  <p className="text-sm font-bold mt-1" style={{ color: g.color }}>{formatCurrency(g.value)}</p>
                </div>
              ))}
            </div>

            {/* Status */}
            <div className="flex items-center gap-3 p-3 bg-warning-50 border border-warning-200 rounded-xl">
              <AlertCircle size={16} className="text-warning-600 flex-shrink-0" />
              <p className="text-sm text-warning-700">GSTR-1 for February 2024 is <strong>not yet filed</strong>. Due date: 11 March 2024</p>
              <button className="btn btn-warning btn-sm ml-auto flex-shrink-0" style={{ background: '#D97706', color: '#fff' }}>File Now</button>
            </div>
          </div>

          {/* B2B Invoices */}
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">B2B Invoices (Registered Customers)</h3>
              <span className="badge badge-primary">{b2bData.length} invoices</span>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>GSTIN</th>
                  <th>Customer</th>
                  <th>Invoice #</th>
                  <th>Invoice Date</th>
                  <th>Invoice Value</th>
                  <th>Taxable Value</th>
                  <th>IGST</th>
                  <th>CGST</th>
                  <th>SGST</th>
                </tr>
              </thead>
              <tbody>
                {b2bData.map(inv => (
                  <tr key={inv.id}>
                    <td className="font-mono text-xs text-gray-600">{inv.customer.gstin}</td>
                    <td className="font-medium text-sm text-gray-800">{inv.customer.name}</td>
                    <td className="font-mono text-xs text-indigo-600 font-semibold">{inv.invoiceNumber}</td>
                    <td className="text-sm text-gray-500">{inv.invoiceDate}</td>
                    <td className="font-bold text-gray-900">{formatCurrency(inv.totalAmount)}</td>
                    <td className="text-gray-700">{formatCurrency(inv.totalTaxableAmount)}</td>
                    <td className="text-gray-600">{formatCurrency(inv.totalIGST)}</td>
                    <td className="text-gray-600">{formatCurrency(inv.totalCGST)}</td>
                    <td className="text-gray-600">{formatCurrency(inv.totalSGST)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* P&L Tab */}
      {activeTab === 'pl' && (
        <div className="space-y-5">
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Profit & Loss Statement</h3>
              <p className="text-sm text-gray-400">April 2023 – February 2024</p>
            </div>

            <div className="space-y-4">
              {/* Revenue Section */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">INCOME</p>
                {[
                  { label: 'Service Revenue', value: 1050000 },
                  { label: 'Product Sales', value: 247000 },
                  { label: 'Other Income', value: 0 },
                ].map(r => (
                  <div key={r.label} className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-600 pl-4">{r.label}</span>
                    <span className="font-medium text-gray-900">{formatCurrency(r.value)}</span>
                  </div>
                ))}
                <div className="flex justify-between py-3 font-bold">
                  <span className="text-gray-800">Total Revenue</span>
                  <span className="text-success-600">{formatCurrency(1297000)}</span>
                </div>
              </div>

              {/* Expenses Section */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 mt-2">EXPENSES</p>
                {[
                  { label: 'Office Rent', value: 45000 },
                  { label: 'Cloud Services', value: 17700 },
                  { label: 'Travel', value: 13250 },
                  { label: 'Food & Entertainment', value: 8500 },
                  { label: 'Software (SaaS)', value: 2360 },
                  { label: 'Other Expenses', value: 500 },
                ].map(e => (
                  <div key={e.label} className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-600 pl-4">{e.label}</span>
                    <span className="font-medium text-gray-600">({formatCurrency(e.value)})</span>
                  </div>
                ))}
                <div className="flex justify-between py-3 font-bold">
                  <span className="text-gray-800">Total Expenses</span>
                  <span className="text-danger-600">({formatCurrency(87310)})</span>
                </div>
              </div>

              {/* Net Profit */}
              <div className="border-t-2 border-gray-200 pt-4">
                <div className="flex justify-between text-xl font-bold">
                  <span className="text-gray-900">Net Profit</span>
                  <span className="text-gradient">{formatCurrency(1209690)}</span>
                </div>
                <p className="text-sm text-success-600 mt-1 flex items-center gap-1">
                  <TrendingUp size={13} />
                  Profit Margin: 93.3%
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
