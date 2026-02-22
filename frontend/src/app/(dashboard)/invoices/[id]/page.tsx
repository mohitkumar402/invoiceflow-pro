'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Download, Send, Edit2, Printer, ArrowLeft,
  CheckCircle2, Clock, AlertCircle, FileCheck,
  Building2, Mail, Phone, MapPin
} from 'lucide-react';
import { mockInvoices } from '@/lib/mock-data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';

const statusConfig: Record<string, { label: string; className: string; icon: React.ElementType; color: string }> = {
  PAID: { label: 'Paid', className: 'badge-success', icon: CheckCircle2, color: '#059669' },
  SENT: { label: 'Sent', className: 'badge-primary', icon: Send, color: '#4F46E5' },
  DRAFT: { label: 'Draft', className: 'badge-gray', icon: FileCheck, color: '#6B7280' },
  OVERDUE: { label: 'Overdue', className: 'badge-danger', icon: AlertCircle, color: '#E11D48' },
  PARTIALLY_PAID: { label: 'Partial', className: 'badge-warning', icon: Clock, color: '#D97706' },
};

export default function InvoiceDetailPage() {
  const { id } = useParams();
  const invoice = mockInvoices.find(i => i.id === id) || mockInvoices[0];
  const s = statusConfig[invoice.status] || statusConfig.DRAFT;

  return (
    <div className="animate-fade-in space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/invoices" className="btn btn-ghost btn-icon btn-sm">
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{invoice.invoiceNumber}</h1>
            <p className="text-sm text-gray-400 mt-0.5">Created {formatDate(invoice.createdAt)}</p>
          </div>
          <span className={cn('badge', s.className)}>
            <s.icon size={10} />
            {s.label}
          </span>
          {invoice.irn && (
            <span className="badge badge-success text-[10px]">
              <FileCheck size={9} />
              IRN Generated
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-sm"><Printer size={14} />Print</button>
          <button className="btn btn-secondary btn-sm"><Download size={14} />Download PDF</button>
          <button className="btn btn-secondary btn-sm"><Send size={14} />Send Email</button>
          {invoice.status === 'DRAFT' && (
            <Link href={`/invoices/edit/${invoice.id}`} className="btn btn-primary btn-sm">
              <Edit2 size={14} />Edit
            </Link>
          )}
        </div>
      </div>

      {/* Invoice Document */}
      <div className="card overflow-hidden" style={{ maxWidth: '860px', margin: '0 auto' }}>
        {/* Invoice Header */}
        <div className="p-8 border-b border-gray-100" style={{ background: 'linear-gradient(135deg, #F5F3FF 0%, #EEF2FF 100%)' }}>
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Building2 size={22} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">InvoiceFlow Pro</h2>
                  <p className="text-xs text-gray-500">GSTIN: 27AABCT1234Z1Z5</p>
                </div>
              </div>
              <div className="text-sm text-gray-600 space-y-0.5">
                <p>402, Tech Park, Andheri East</p>
                <p>Mumbai, Maharashtra - 400001</p>
                <p className="flex items-center gap-1.5"><Phone size={11} /> +91 98765 43210</p>
                <p className="flex items-center gap-1.5"><Mail size={11} /> billing@invoiceflow.in</p>
              </div>
            </div>
            <div className="text-right">
              <div className="inline-block px-4 py-2 rounded-xl mb-4" style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }}>
                <p className="text-white font-bold text-xl">{invoice.type.replace('_', ' ')}</p>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-end gap-6">
                  <span className="text-gray-500 font-medium">Invoice No:</span>
                  <span className="font-bold text-gray-900 font-mono">{invoice.invoiceNumber}</span>
                </div>
                <div className="flex justify-end gap-6">
                  <span className="text-gray-500 font-medium">Date:</span>
                  <span className="text-gray-700">{formatDate(invoice.invoiceDate)}</span>
                </div>
                <div className="flex justify-end gap-6">
                  <span className="text-gray-500 font-medium">Due Date:</span>
                  <span className={cn('font-medium', invoice.status === 'OVERDUE' ? 'text-danger-600' : 'text-gray-700')}>
                    {formatDate(invoice.dueDate)}
                  </span>
                </div>
              </div>
              {invoice.irn && (
                <div className="mt-3 p-2 bg-white/70 rounded-xl text-left">
                  <p className="text-[10px] text-gray-500 font-medium">IRN</p>
                  <p className="text-[10px] font-mono text-gray-600 break-all leading-relaxed">{invoice.irn.substring(0, 40)}...</p>
                  {invoice.ackNo && (
                    <>
                      <p className="text-[10px] text-gray-500 font-medium mt-1">ACK No: {invoice.ackNo}</p>
                      <p className="text-[10px] text-gray-400">ACK Date: {formatDate(invoice.ackDate)}</p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bill To */}
        <div className="px-8 py-5 grid grid-cols-2 gap-8 border-b border-gray-100">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Bill To</p>
            <p className="font-bold text-gray-900">{invoice.customer.name}</p>
            {invoice.customer.gstin && (
              <p className="text-xs font-mono text-gray-500 mt-0.5">GSTIN: {invoice.customer.gstin}</p>
            )}
            <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">
              {invoice.customer.address.line1}<br />
              {invoice.customer.address.city}, {invoice.customer.address.state} - {invoice.customer.address.pincode}
            </p>
            <p className="text-sm text-gray-500 mt-1">{invoice.customer.email}</p>
            <p className="text-sm text-gray-500">{invoice.customer.phone}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Supply Details</p>
            <div className="space-y-1.5 text-sm">
              <div className="flex gap-4">
                <span className="text-gray-500 w-24">GST Type:</span>
                <span className="font-medium text-gray-700">{invoice.gstType === 'IGST' ? 'Inter-State (IGST)' : 'Intra-State (CGST+SGST)'}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-gray-500 w-24">Place of Supply:</span>
                <span className="font-medium text-gray-700">{invoice.customer.address.state}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-gray-500 w-24">Reverse Charge:</span>
                <span className="font-medium text-gray-700">No</span>
              </div>
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="px-8 py-5">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: '#F5F3FF' }}>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-600 rounded-l-lg">#</th>
                <th className="text-left py-3 px-3 text-xs font-semibold text-gray-600">Item & Description</th>
                <th className="text-center py-3 px-3 text-xs font-semibold text-gray-600">HSN/SAC</th>
                <th className="text-center py-3 px-3 text-xs font-semibold text-gray-600">Qty</th>
                <th className="text-right py-3 px-3 text-xs font-semibold text-gray-600">Rate</th>
                <th className="text-right py-3 px-3 text-xs font-semibold text-gray-600">Taxable</th>
                <th className="text-right py-3 px-3 text-xs font-semibold text-gray-600">
                  {invoice.gstType === 'IGST' ? 'IGST' : 'GST'}
                </th>
                <th className="text-right py-3 px-3 text-xs font-semibold text-gray-600 rounded-r-lg">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, i) => (
                <tr key={item.id} className="border-b border-gray-50">
                  <td className="py-4 px-3 text-gray-400 text-xs">{i + 1}</td>
                  <td className="py-4 px-3">
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.unit}</p>
                  </td>
                  <td className="py-4 px-3 text-center text-gray-500 font-mono text-xs">{item.hsnSacCode}</td>
                  <td className="py-4 px-3 text-center text-gray-600">{item.quantity}</td>
                  <td className="py-4 px-3 text-right text-gray-600">{formatCurrency(item.price)}</td>
                  <td className="py-4 px-3 text-right text-gray-700">{formatCurrency(item.taxableAmount)}</td>
                  <td className="py-4 px-3 text-right text-gray-600 text-xs">
                    {invoice.gstType === 'CGST_SGST' ? (
                      <>
                        <span className="block">CGST: {formatCurrency(item.cgst)}</span>
                        <span className="block">SGST: {formatCurrency(item.sgst)}</span>
                      </>
                    ) : (
                      <span>{formatCurrency(item.igst)}</span>
                    )}
                  </td>
                  <td className="py-4 px-3 text-right font-bold text-gray-900">{formatCurrency(item.totalAmount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="px-8 pb-6 flex justify-end">
          <div className="w-72">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Sub Total</span>
                <span>{formatCurrency(invoice.subTotal)}</span>
              </div>
              {invoice.totalDiscount > 0 && (
                <div className="flex justify-between text-success-600">
                  <span>Discount</span>
                  <span>- {formatCurrency(invoice.totalDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Taxable Amount</span>
                <span>{formatCurrency(invoice.totalTaxableAmount)}</span>
              </div>
              {invoice.gstType === 'CGST_SGST' ? (
                <>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>CGST</span><span>{formatCurrency(invoice.totalCGST)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>SGST</span><span>{formatCurrency(invoice.totalSGST)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-gray-500 text-xs">
                  <span>IGST</span><span>{formatCurrency(invoice.totalIGST)}</span>
                </div>
              )}
              {invoice.roundOff !== 0 && (
                <div className="flex justify-between text-gray-500 text-xs">
                  <span>Round Off</span><span>{invoice.roundOff > 0 ? '+' : ''}{invoice.roundOff.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-base text-gray-900">
                <span>Total Amount</span>
                <span className="text-gradient">{formatCurrency(invoice.totalAmount)}</span>
              </div>
              {invoice.amountPaid > 0 && (
                <>
                  <div className="flex justify-between text-success-600 text-sm">
                    <span>Amount Paid</span>
                    <span>- {formatCurrency(invoice.amountPaid)}</span>
                  </div>
                  <div className="flex justify-between text-danger-600 font-bold">
                    <span>Balance Due</span>
                    <span>{formatCurrency(invoice.balanceDue)}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Notes & Bank Details */}
        <div className="px-8 pb-6 grid grid-cols-2 gap-6 border-t border-gray-100 pt-5">
          <div>
            {invoice.notes && (
              <>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Notes</p>
                <p className="text-sm text-gray-600">{invoice.notes}</p>
              </>
            )}
            {invoice.termsAndConditions && (
              <div className="mt-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Terms & Conditions</p>
                <p className="text-xs text-gray-500">{invoice.termsAndConditions}</p>
              </div>
            )}
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Payment Details</p>
            <div className="text-xs text-gray-600 space-y-1">
              <p><span className="text-gray-400">Bank:</span> HDFC Bank</p>
              <p><span className="text-gray-400">Account:</span> 5012*****1234</p>
              <p><span className="text-gray-400">IFSC:</span> HDFC0001234</p>
              <p><span className="text-gray-400">UPI:</span> invoiceflow@hdfcbank</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">This is a computer-generated invoice. No signature required.</p>
          {invoice.irn && (
            <p className="text-[10px] text-gray-400 mt-1">
              IRN: {invoice.irn} | ACK: {invoice.ackNo} | Date: {formatDate(invoice.ackDate)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
