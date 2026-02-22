import type { InvoiceItemForm } from './types';

// ============ CURRENCY ============
export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

// ============ DATE ============
export function formatDate(dateStr: string | undefined, opts?: Intl.DateTimeFormatOptions): string {
  if (!dateStr) return '-';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', ...opts,
  }).format(new Date(dateStr));
}

export function formatDateTime(dateStr: string | undefined): string {
  if (!dateStr) return '-';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(dateStr));
}

export function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export function addDays(dateStr: string, days: number): string {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export function daysBetween(date1: string, date2: string): number {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
}

export function isOverdue(dueDateStr: string, status: string): boolean {
  if (status === 'PAID' || status === 'CANCELLED') return false;
  return new Date(dueDateStr) < new Date();
}

export function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

// ============ GST CALCULATIONS ============
export function calculateItemAmounts(item: InvoiceItemForm, gstType: 'CGST_SGST' | 'IGST') {
  const baseAmount = item.quantity * item.price;
  let discountAmount = 0;
  if (item.discountType === 'PERCENT') {
    discountAmount = (baseAmount * item.discount) / 100;
  } else {
    discountAmount = item.discount;
  }

  const taxableAmount = baseAmount - discountAmount;
  const gstAmount = (taxableAmount * item.gstRate) / 100;
  const cessAmount = (taxableAmount * item.cessRate) / 100;

  const cgst = gstType === 'CGST_SGST' ? gstAmount / 2 : 0;
  const sgst = gstType === 'CGST_SGST' ? gstAmount / 2 : 0;
  const igst = gstType === 'IGST' ? gstAmount : 0;
  const totalAmount = taxableAmount + gstAmount + cessAmount;

  return { taxableAmount, cgst, sgst, igst, cess: cessAmount, totalAmount, discountAmount };
}

export function calculateInvoiceTotals(items: InvoiceItemForm[], gstType: 'CGST_SGST' | 'IGST', roundOff = false) {
  let subTotal = 0;
  let totalDiscount = 0;
  let totalTaxableAmount = 0;
  let totalCGST = 0;
  let totalSGST = 0;
  let totalIGST = 0;
  let totalCess = 0;

  for (const item of items) {
    const calc = calculateItemAmounts(item, gstType);
    subTotal += item.quantity * item.price;
    totalDiscount += calc.discountAmount;
    totalTaxableAmount += calc.taxableAmount;
    totalCGST += calc.cgst;
    totalSGST += calc.sgst;
    totalIGST += calc.igst;
    totalCess += calc.cess;
  }

  const totalTax = totalCGST + totalSGST + totalIGST + totalCess;
  const totalBeforeRound = totalTaxableAmount + totalTax;
  const roundOffAmount = roundOff ? Math.round(totalBeforeRound) - totalBeforeRound : 0;
  const totalAmount = totalBeforeRound + roundOffAmount;

  return {
    subTotal,
    totalDiscount,
    totalTaxableAmount,
    totalCGST,
    totalSGST,
    totalIGST,
    totalCess,
    totalTax,
    roundOff: roundOffAmount,
    totalAmount,
  };
}

// ============ STRING UTILS ============
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function truncate(str: string, length = 30): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function slugify(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').trim();
}

export function initials(name: string): string {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
}

// ============ VALIDATION ============
export function validateGSTIN(gstin: string): boolean {
  const re = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return re.test(gstin);
}

export function validatePAN(pan: string): boolean {
  const re = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return re.test(pan);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone);
}

// ============ INVOICE NUMBERING ============
export function generateInvoiceNumber(prefix: string, startNumber: number, existingCount: number): string {
  const num = startNumber + existingCount;
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, '0');
  return `${prefix}-${year}${month}-${String(num).padStart(4, '0')}`;
}

// ============ DOWNLOAD UTILS ============
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============ COLOR UTILS ============
export function getAvatarColor(name: string): string {
  const colors = [
    '#4F46E5', '#7C3AED', '#059669', '#D97706', '#DC2626',
    '#0891B2', '#C026D3', '#E11D48', '#0284C7', '#15803D',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

// ============ STORAGE ============
export const storage = {
  get: <T>(key: string, fallback?: T): T | undefined => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch { return fallback; }
  },
  set: (key: string, value: unknown): void => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove: (key: string): void => {
    try { localStorage.removeItem(key); } catch {}
  },
};
