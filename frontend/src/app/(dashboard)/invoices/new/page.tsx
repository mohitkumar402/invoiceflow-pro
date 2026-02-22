'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus, Trash2, Save, Send, Eye, ChevronDown, X,
  Calculator, AlertCircle, CheckCircle2, FileText,
  User, Package, Calendar, FileCheck
} from 'lucide-react';
import { mockCustomers, mockProducts, gstRates, unitOptions } from '@/lib/mock-data';
import { calculateItemAmounts, calculateInvoiceTotals, formatCurrency, todayISO, addDays, cn } from '@/lib/utils';
import type { InvoiceItemForm, GSTType } from '@/lib/types';

const emptyItem = (): InvoiceItemForm => ({
  name: '', description: '', hsnSacCode: '', quantity: 1, unit: 'Nos',
  price: 0, discount: 0, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
});

export default function NewInvoicePage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState<'details' | 'items' | 'notes'>('details');

  // Form state
  const [customerId, setCustomerId] = useState('');
  const [invoiceType, setInvoiceType] = useState<'TAX_INVOICE' | 'PROFORMA'>('TAX_INVOICE');
  const [gstType, setGstType] = useState<GSTType>('CGST_SGST');
  const [invoiceDate, setInvoiceDate] = useState(todayISO());
  const [dueDate, setDueDate] = useState(addDays(todayISO(), 30));
  const [items, setItems] = useState<InvoiceItemForm[]>([emptyItem()]);
  const [notes, setNotes] = useState('Thank you for your business!');
  const [terms, setTerms] = useState('Payment due within 30 days from invoice date.');
  const [roundOff, setRoundOff] = useState(true);
  const [showProductPicker, setShowProductPicker] = useState<number | null>(null);

  const selectedCustomer = mockCustomers.find(c => c.id === customerId);
  const totals = calculateInvoiceTotals(items, gstType, roundOff);

  useEffect(() => {
    if (selectedCustomer) {
      const isSameState = selectedCustomer.address.stateCode === '27';
      setGstType(isSameState ? 'CGST_SGST' : 'IGST');
    }
  }, [customerId]);

  const addItem = () => setItems(prev => [...prev, emptyItem()]);
  const removeItem = (i: number) => setItems(prev => prev.filter((_, idx) => idx !== i));
  const updateItem = (i: number, key: keyof InvoiceItemForm, value: any) => {
    setItems(prev => prev.map((item, idx) => idx === i ? { ...item, [key]: value } : item));
  };

  const selectProduct = (itemIndex: number, productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;
    setItems(prev => prev.map((item, idx) => idx === itemIndex ? {
      ...item, productId,
      name: product.name,
      description: product.description || '',
      hsnSacCode: product.hsnSacCode,
      price: product.price,
      unit: product.unit,
      gstRate: product.gstRate,
    } : item));
    setShowProductPicker(null);
  };

  const handleSave = async (action: 'DRAFT' | 'SEND') => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1200));
    setSaving(false);
    router.push('/invoices');
  };

  const isValid = customerId && items.every(i => i.name && i.quantity > 0 && i.price > 0);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">New Invoice</h1>
          <p className="text-sm text-gray-500 mt-0.5">Create a GST-compliant tax invoice</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => {}} className="btn btn-secondary btn-sm">
            <Eye size={14} />
            Preview
          </button>
          <button onClick={() => handleSave('DRAFT')} disabled={saving} className="btn btn-ghost btn-sm">
            <Save size={14} />
            Save Draft
          </button>
          <button onClick={() => handleSave('SEND')} disabled={saving || !isValid} className="btn btn-primary btn-sm">
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Send size={14} />
                Save & Send
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">
        {/* Main Form */}
        <div className="space-y-4">
          {/* Invoice Details */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <FileText size={15} className="text-indigo-600" />
              </div>
              <h2 className="text-base font-bold text-gray-900">Invoice Details</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="label">Invoice Type</label>
                <select className="select" value={invoiceType} onChange={e => setInvoiceType(e.target.value as any)}>
                  <option value="TAX_INVOICE">Tax Invoice</option>
                  <option value="PROFORMA">Proforma Invoice</option>
                </select>
              </div>
              <div>
                <label className="label">GST Type</label>
                <select className="select" value={gstType} onChange={e => setGstType(e.target.value as GSTType)}>
                  <option value="CGST_SGST">Intra-State (CGST + SGST)</option>
                  <option value="IGST">Inter-State (IGST)</option>
                </select>
              </div>
              <div>
                <label className="label">Invoice Number</label>
                <input className="input bg-gray-50 font-mono" value="INV-202402-0006" readOnly />
              </div>
              <div>
                <label className="label">Invoice Date</label>
                <input type="date" className="input" value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} />
              </div>
              <div>
                <label className="label">Due Date</label>
                <input type="date" className="input" value={dueDate} onChange={e => setDueDate(e.target.value)} />
              </div>
              <div>
                <label className="label">Payment Terms</label>
                <select className="select" onChange={e => setDueDate(addDays(invoiceDate, parseInt(e.target.value)))}>
                  <option value="7">Net 7</option>
                  <option value="15">Net 15</option>
                  <option value="30" defaultChecked>Net 30</option>
                  <option value="45">Net 45</option>
                  <option value="60">Net 60</option>
                  <option value="0">Due on Receipt</option>
                </select>
              </div>
            </div>
          </div>

          {/* Customer Selection */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                <User size={15} className="text-green-600" />
              </div>
              <h2 className="text-base font-bold text-gray-900">Bill To</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Select Customer *</label>
                <select className="select" value={customerId} onChange={e => setCustomerId(e.target.value)}>
                  <option value="">Choose a customer...</option>
                  {mockCustomers.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              {!customerId && (
                <div className="flex items-end">
                  <button className="btn btn-secondary btn-sm">
                    <Plus size={14} />
                    Add New Customer
                  </button>
                </div>
              )}
            </div>

            {selectedCustomer && (
              <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="font-bold text-gray-900">{selectedCustomer.name}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{selectedCustomer.email} · {selectedCustomer.phone}</p>
                    <p className="text-gray-600 mt-1.5 text-xs leading-relaxed">
                      {selectedCustomer.address.line1}, {selectedCustomer.address.city},<br />
                      {selectedCustomer.address.state} - {selectedCustomer.address.pincode}
                    </p>
                  </div>
                  <div>
                    {selectedCustomer.gstin && (
                      <div>
                        <p className="text-xs text-gray-400 font-medium">GSTIN</p>
                        <p className="font-mono text-xs font-semibold text-gray-800">{selectedCustomer.gstin}</p>
                      </div>
                    )}
                    {selectedCustomer.outstandingBalance > 0 && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-warning-600 bg-warning-100 px-2 py-1 rounded-lg w-fit">
                        <AlertCircle size={11} />
                        Outstanding: {formatCurrency(selectedCustomer.outstandingBalance)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Line Items */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Package size={15} className="text-amber-600" />
                </div>
                <h2 className="text-base font-bold text-gray-900">Line Items</h2>
              </div>
              <button onClick={addItem} className="btn btn-secondary btn-sm">
                <Plus size={14} />
                Add Item
              </button>
            </div>

            {/* Table Header */}
            <div className="hidden lg:grid gap-2 mb-2 px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider"
              style={{ gridTemplateColumns: '2fr 80px 100px 110px 90px 100px 40px' }}>
              <span>Item / Service</span>
              <span className="text-center">Qty</span>
              <span className="text-center">Rate (₹)</span>
              <span className="text-center">Discount</span>
              <span className="text-center">GST %</span>
              <span className="text-right">Amount</span>
              <span></span>
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => {
                const calc = calculateItemAmounts(item, gstType);
                return (
                  <div key={idx} className="border border-gray-100 rounded-xl p-3 hover:border-indigo-200 transition-colors bg-gray-50/50">
                    {/* Item row */}
                    <div className="grid gap-2" style={{ gridTemplateColumns: '2fr 80px 100px 110px 90px 100px 40px' }}>
                      {/* Item Name with product picker */}
                      <div className="relative min-w-0">
                        <input
                          className="input text-sm"
                          placeholder="Item name or service..."
                          value={item.name}
                          onChange={e => updateItem(idx, 'name', e.target.value)}
                          onFocus={() => setShowProductPicker(idx)}
                        />
                        {showProductPicker === idx && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setShowProductPicker(null)} />
                            <div className="absolute left-0 top-full mt-1 w-72 bg-white rounded-xl shadow-modal border border-gray-100 z-50 overflow-hidden animate-scale-in">
                              <div className="p-2 border-b border-gray-100">
                                <p className="text-xs font-semibold text-gray-500 px-2">Quick Select Product</p>
                              </div>
                              <div className="max-h-52 overflow-y-auto">
                                {mockProducts.map(p => (
                                  <button
                                    key={p.id}
                                    onClick={() => selectProduct(idx, p.id)}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-indigo-50 transition-colors text-left"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                                      <Package size={13} className="text-indigo-600" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-sm font-medium text-gray-800 truncate">{p.name}</p>
                                      <p className="text-xs text-gray-400">₹{p.price}/{p.unit} · GST {p.gstRate}%</p>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Qty */}
                      <input
                        type="number" min="1" className="input text-center text-sm"
                        value={item.quantity}
                        onChange={e => updateItem(idx, 'quantity', parseFloat(e.target.value) || 0)}
                      />

                      {/* Rate */}
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                        <input
                          type="number" className="input pl-7 text-sm"
                          value={item.price}
                          onChange={e => updateItem(idx, 'price', parseFloat(e.target.value) || 0)}
                        />
                      </div>

                      {/* Discount */}
                      <div className="flex gap-1">
                        <input
                          type="number" min="0" className="input text-sm flex-1"
                          value={item.discount}
                          onChange={e => updateItem(idx, 'discount', parseFloat(e.target.value) || 0)}
                        />
                        <select
                          className="input px-2 text-xs w-14"
                          value={item.discountType}
                          onChange={e => updateItem(idx, 'discountType', e.target.value as any)}
                        >
                          <option value="PERCENT">%</option>
                          <option value="AMOUNT">₹</option>
                        </select>
                      </div>

                      {/* GST Rate */}
                      <select
                        className="select text-sm"
                        value={item.gstRate}
                        onChange={e => updateItem(idx, 'gstRate', parseFloat(e.target.value))}
                      >
                        {gstRates.map(r => (
                          <option key={r} value={r}>{r}%</option>
                        ))}
                      </select>

                      {/* Amount */}
                      <div className="flex items-center justify-end">
                        <p className="font-bold text-gray-900 text-sm">{formatCurrency(calc.totalAmount)}</p>
                      </div>

                      {/* Delete */}
                      {items.length > 1 && (
                        <button
                          onClick={() => removeItem(idx)}
                          className="btn btn-ghost btn-icon btn-sm text-danger-500 hover:bg-danger-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>

                    {/* Sub details */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 px-1">
                      <div>
                        <p className="text-[10px] text-gray-400">HSN/SAC Code</p>
                        <input
                          className="input input text-xs py-1 mt-0.5"
                          placeholder="HSN/SAC"
                          value={item.hsnSacCode}
                          onChange={e => updateItem(idx, 'hsnSacCode', e.target.value)}
                        />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Unit</p>
                        <select className="select text-xs py-1 mt-0.5" value={item.unit} onChange={e => updateItem(idx, 'unit', e.target.value)}>
                          {unitOptions.map(u => <option key={u} value={u}>{u}</option>)}
                        </select>
                      </div>
                      <div className="col-span-2">
                        <p className="text-[10px] text-gray-400">Tax Breakup</p>
                        <p className="text-xs text-gray-600 mt-0.5">
                          Taxable: {formatCurrency(calc.taxableAmount)} ·{' '}
                          {gstType === 'CGST_SGST'
                            ? `CGST: ${formatCurrency(calc.cgst)} · SGST: ${formatCurrency(calc.sgst)}`
                            : `IGST: ${formatCurrency(calc.igst)}`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={addItem} className="mt-3 w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition-all flex items-center justify-center gap-2">
              <Plus size={15} />
              Add another line item
            </button>
          </div>

          {/* Notes & Terms */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-gray-900 mb-4">Notes & Terms</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Notes (visible to customer)</label>
                <textarea
                  className="input resize-none"
                  rows={3}
                  placeholder="Any notes or instructions..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                />
              </div>
              <div>
                <label className="label">Terms & Conditions</label>
                <textarea
                  className="input resize-none"
                  rows={3}
                  placeholder="Payment terms, conditions..."
                  value={terms}
                  onChange={e => setTerms(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Summary */}
        <div className="space-y-4">
          {/* Invoice Summary */}
          <div className="card p-5 sticky top-20">
            <div className="flex items-center gap-2 mb-4">
              <Calculator size={16} className="text-indigo-600" />
              <h3 className="text-base font-bold text-gray-900">Invoice Summary</h3>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Sub Total</span>
                <span className="font-medium">{formatCurrency(totals.subTotal)}</span>
              </div>
              {totals.totalDiscount > 0 && (
                <div className="flex justify-between text-success-600">
                  <span>Discount</span>
                  <span className="font-medium">- {formatCurrency(totals.totalDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Taxable Amount</span>
                <span className="font-medium">{formatCurrency(totals.totalTaxableAmount)}</span>
              </div>
              <div className="divider my-1" />

              {gstType === 'CGST_SGST' ? (
                <>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>CGST</span>
                    <span>{formatCurrency(totals.totalCGST)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>SGST</span>
                    <span>{formatCurrency(totals.totalSGST)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-gray-500 text-xs">
                  <span>IGST</span>
                  <span>{formatCurrency(totals.totalIGST)}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-600">
                <span>Total GST</span>
                <span className="font-medium">{formatCurrency(totals.totalTax)}</span>
              </div>

              {/* Round Off toggle */}
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-500 text-xs">Round Off</span>
                <div className="flex items-center gap-2">
                  {roundOff && totals.roundOff !== 0 && (
                    <span className="text-xs text-gray-500">{totals.roundOff > 0 ? '+' : ''}{totals.roundOff.toFixed(2)}</span>
                  )}
                  <button
                    onClick={() => setRoundOff(!roundOff)}
                    className={cn(
                      'w-9 h-5 rounded-full transition-all duration-200 relative',
                      roundOff ? 'bg-indigo-500' : 'bg-gray-200'
                    )}
                  >
                    <div className={cn(
                      'absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200',
                      roundOff ? 'left-4' : 'left-0.5'
                    )} />
                  </button>
                </div>
              </div>

              <div className="divider my-1" />
              <div className="flex justify-between text-base font-bold text-gray-900">
                <span>Total Amount</span>
                <span className="text-gradient">{formatCurrency(totals.totalAmount)}</span>
              </div>
            </div>

            {/* Amount in words */}
            <div className="mt-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-[10px] text-gray-400 font-medium mb-1">AMOUNT IN WORDS</p>
              <p className="text-xs text-gray-600 italic">Rupees {formatCurrency(totals.totalAmount).replace('₹', '').trim()} Only</p>
            </div>

            {/* Actions */}
            <div className="mt-4 space-y-2">
              <button
                onClick={() => handleSave('SEND')}
                disabled={saving || !isValid}
                className="btn btn-primary w-full justify-center"
              >
                {saving ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </span>
                ) : (
                  <><Send size={14} />Save & Send Invoice</>
                )}
              </button>
              <button onClick={() => handleSave('DRAFT')} className="btn btn-secondary w-full justify-center">
                <Save size={14} />
                Save as Draft
              </button>
            </div>

            {!isValid && (
              <div className="mt-3 flex items-start gap-2 text-xs text-warning-600 bg-warning-50 px-3 py-2 rounded-xl">
                <AlertCircle size={13} className="flex-shrink-0 mt-0.5" />
                Please select a customer and fill in all item details.
              </div>
            )}

            {/* e-Invoice Info */}
            <div className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
              <div className="flex items-center gap-1.5 mb-1.5">
                <FileCheck size={13} className="text-indigo-600" />
                <p className="text-xs font-semibold text-indigo-700">e-Invoice Ready</p>
              </div>
              <p className="text-[10px] text-indigo-500 leading-relaxed">
                IRN will be generated automatically via IRP after saving. QR code will be embedded in the PDF.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
