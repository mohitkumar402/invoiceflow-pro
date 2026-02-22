// ============ CORE TYPES ============

export type GSTType = 'CGST_SGST' | 'IGST';
export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED' | 'PARTIALLY_PAID';
export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
export type ExpenseCategory = 'TRAVEL' | 'FOOD' | 'OFFICE' | 'SOFTWARE' | 'MARKETING' | 'SALARY' | 'UTILITIES' | 'OTHER';
export type PaymentMethod = 'UPI' | 'BANK_TRANSFER' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'CASH' | 'CHEQUE' | 'NETBANKING';

// ============ BUSINESS ============

export interface Business {
  id: string;
  name: string;
  email: string;
  phone: string;
  gstin: string;
  pan: string;
  address: Address;
  logo?: string;
  bankDetails: BankDetails;
  invoicePrefix: string;
  invoiceStartNumber: number;
  termsAndConditions: string;
  currency: string;
  timezone: string;
  financialYearStart: number; // Month (1-12)
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  stateCode: string;
  pincode: string;
  country: string;
}

export interface BankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  upiId?: string;
}

// ============ CUSTOMER ============

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  gstin?: string;
  pan?: string;
  address: Address;
  type: 'B2B' | 'B2C';
  creditLimit?: number;
  outstandingBalance: number;
  totalRevenue: number;
  invoiceCount: number;
  paymentTerms: number; // days
  notes?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

// ============ PRODUCT / SERVICE ============

export interface Product {
  id: string;
  name: string;
  description?: string;
  type: 'PRODUCT' | 'SERVICE';
  hsnSacCode: string;
  unit: string;
  price: number;
  gstRate: number; // 0, 5, 12, 18, 28
  cessRate?: number;
  isActive: boolean;
  stock?: number;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

// ============ INVOICE ============

export interface InvoiceItem {
  id: string;
  productId?: string;
  name: string;
  description?: string;
  hsnSacCode: string;
  quantity: number;
  unit: string;
  price: number;
  discount: number;
  discountType: 'PERCENT' | 'AMOUNT';
  gstRate: number;
  cessRate: number;
  // Calculated
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalAmount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  type: 'TAX_INVOICE' | 'PROFORMA' | 'CREDIT_NOTE' | 'DEBIT_NOTE';
  gstType: GSTType;
  customer: Customer;
  customerId: string;
  items: InvoiceItem[];
  invoiceDate: string;
  dueDate: string;
  // Amounts
  subTotal: number;
  totalDiscount: number;
  totalTaxableAmount: number;
  totalCGST: number;
  totalSGST: number;
  totalIGST: number;
  totalCess: number;
  totalTax: number;
  roundOff: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  // GST / IRP
  irn?: string;
  ackNo?: string;
  ackDate?: string;
  qrCode?: string;
  eWayBillNo?: string;
  // Notes
  notes?: string;
  termsAndConditions?: string;
  // Payment
  payments: Payment[];
  // Meta
  createdAt: string;
  updatedAt: string;
  sentAt?: string;
  paidAt?: string;
}

// ============ PAYMENT ============

export interface Payment {
  id: string;
  invoiceId: string;
  invoiceNumber?: string;
  customerId: string;
  customerName?: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  reference?: string;
  transactionId?: string;
  notes?: string;
  paidAt: string;
  createdAt: string;
}

// ============ EXPENSE ============

export interface Expense {
  id: string;
  title: string;
  description?: string;
  amount: number;
  gstAmount?: number;
  totalAmount: number;
  category: ExpenseCategory;
  vendor?: string;
  receipt?: string;
  date: string;
  isRecurring: boolean;
  recurringPeriod?: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
  paymentMethod: PaymentMethod;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

// ============ SUBSCRIPTION ============

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  billingPeriod: 'MONTHLY' | 'YEARLY';
  features: string[];
  invoiceLimit: number;
  customerLimit: number;
  isActive: boolean;
}

export interface Subscription {
  id: string;
  customerId: string;
  planId: string;
  plan: Plan;
  status: 'ACTIVE' | 'PAUSED' | 'CANCELLED' | 'TRIAL';
  startDate: string;
  endDate?: string;
  trialEndDate?: string;
  nextBillingDate: string;
  amount: number;
  currency: string;
  gatewaySubscriptionId?: string;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}

// ============ DASHBOARD / ANALYTICS ============

export interface DashboardStats {
  totalRevenue: number;
  revenueGrowth: number;
  totalInvoices: number;
  invoicesGrowth: number;
  pendingPayments: number;
  overdueAmount: number;
  totalCustomers: number;
  customersGrowth: number;
  totalExpenses: number;
  netProfit: number;
  collectionRate: number;
  avgInvoiceValue: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface InvoiceStatusBreakdown {
  status: InvoiceStatus;
  count: number;
  amount: number;
}

// ============ NOTIFICATIONS ============

export interface Notification {
  id: string;
  type: 'PAYMENT_RECEIVED' | 'INVOICE_OVERDUE' | 'PAYMENT_REMINDER' | 'IRP_SUCCESS' | 'IRP_FAILED' | 'SYSTEM';
  title: string;
  message: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
}

// ============ REPORT ============

export interface GSTRReport {
  period: string;
  b2b: B2BEntry[];
  b2c: B2CEntry[];
  totalTaxableValue: number;
  totalIGST: number;
  totalCGST: number;
  totalSGST: number;
  totalCess: number;
}

export interface B2BEntry {
  gstin: string;
  customerName: string;
  invoiceNumber: string;
  invoiceDate: string;
  invoiceValue: number;
  taxableValue: number;
  igst: number;
  cgst: number;
  sgst: number;
  cess: number;
  place: string;
  reverseCharge: boolean;
}

export interface B2CEntry {
  invoiceNumber: string;
  invoiceDate: string;
  invoiceValue: number;
  taxableValue: number;
  igst: number;
  cgst: number;
  sgst: number;
  cess: number;
  place: string;
}

// ============ FORM TYPES ============

export interface InvoiceFormData {
  customerId: string;
  type: Invoice['type'];
  gstType: GSTType;
  invoiceDate: string;
  dueDate: string;
  items: InvoiceItemForm[];
  notes: string;
  termsAndConditions: string;
  roundOff: boolean;
}

export interface InvoiceItemForm {
  productId?: string;
  name: string;
  description: string;
  hsnSacCode: string;
  quantity: number;
  unit: string;
  price: number;
  discount: number;
  discountType: 'PERCENT' | 'AMOUNT';
  gstRate: number;
  cessRate: number;
}

// ============ API RESPONSE ============

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ============ FILTER TYPES ============

export interface InvoiceFilters {
  status?: InvoiceStatus;
  customerId?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  limit?: number;
}
