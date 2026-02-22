import type { Customer, Product, Invoice, Expense, Payment, DashboardStats, RevenueDataPoint, Notification, InvoiceStatus } from './types';

// ============ CUSTOMERS ============
export const mockCustomers: Customer[] = [
  {
    id: 'c1', name: 'TechSolutions Pvt Ltd', email: 'accounts@techsolutions.in',
    phone: '9876543210', gstin: '27AABCT1234Z1Z5', pan: 'AABCT1234Z',
    type: 'B2B', outstandingBalance: 45000, totalRevenue: 380000, invoiceCount: 18,
    paymentTerms: 30, isActive: true, tags: ['IT', 'Premium'],
    address: { line1: '402, Tech Park', city: 'Mumbai', state: 'Maharashtra', stateCode: '27', pincode: '400001', country: 'India' },
    notes: 'Net-30 payment terms. Key account.', createdAt: '2024-01-15T00:00:00Z', updatedAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'c2', name: 'Sharma Enterprises', email: 'billing@sharmaent.com',
    phone: '9845001234', gstin: '06AAFCS1234B1ZV', pan: 'AAFCS1234B',
    type: 'B2B', outstandingBalance: 12500, totalRevenue: 145000, invoiceCount: 9,
    paymentTerms: 15, isActive: true, tags: ['Retail'],
    address: { line1: 'Plot 12, Industrial Area', city: 'Gurugram', state: 'Haryana', stateCode: '06', pincode: '122001', country: 'India' },
    notes: '', createdAt: '2024-02-10T00:00:00Z', updatedAt: '2024-02-20T00:00:00Z',
  },
  {
    id: 'c3', name: 'GlobalTrade Inc', email: 'finance@globaltrade.io',
    phone: '8899001122', gstin: '29AAACG1234K1Z3', pan: 'AAACG1234K',
    type: 'B2B', outstandingBalance: 0, totalRevenue: 520000, invoiceCount: 24,
    paymentTerms: 7, isActive: true, tags: ['Export', 'Premium'],
    address: { line1: '8th Floor, World Trade Center', city: 'Bangalore', state: 'Karnataka', stateCode: '29', pincode: '560001', country: 'India' },
    notes: 'Always pays on time. Preferred customer.', createdAt: '2024-01-05T00:00:00Z', updatedAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'c4', name: 'Raj Kumar', email: 'raj.kumar@email.com',
    phone: '9123456789', type: 'B2C', outstandingBalance: 5000, totalRevenue: 42000, invoiceCount: 6,
    paymentTerms: 7, isActive: true, tags: ['Individual'],
    address: { line1: '15, MG Road', city: 'Pune', state: 'Maharashtra', stateCode: '27', pincode: '411001', country: 'India' },
    notes: '', createdAt: '2024-03-01T00:00:00Z', updatedAt: '2024-03-15T00:00:00Z',
  },
  {
    id: 'c5', name: 'NextGen Startups', email: 'ops@nextgenstartups.in',
    phone: '9988776655', gstin: '27AABCN5678M1Z1', pan: 'AABCN5678M',
    type: 'B2B', outstandingBalance: 78000, totalRevenue: 210000, invoiceCount: 12,
    paymentTerms: 30, isActive: true, tags: ['Startup', 'Tech'],
    address: { line1: 'Co-working Space, Bandra Kurla Complex', city: 'Mumbai', state: 'Maharashtra', stateCode: '27', pincode: '400051', country: 'India' },
    notes: 'Needs payment reminders.', createdAt: '2024-02-20T00:00:00Z', updatedAt: '2024-02-28T00:00:00Z',
  },
];

// ============ PRODUCTS ============
export const mockProducts: Product[] = [
  {
    id: 'p1', name: 'Web Development Services', type: 'SERVICE',
    hsnSacCode: '998314', unit: 'Hours', price: 2000, gstRate: 18,
    isActive: true, category: 'Development',
    description: 'Custom web application development services',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p2', name: 'Mobile App Development', type: 'SERVICE',
    hsnSacCode: '998314', unit: 'Hours', price: 2500, gstRate: 18,
    isActive: true, category: 'Development',
    description: 'iOS and Android app development',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p3', name: 'Cloud Hosting (Monthly)', type: 'SERVICE',
    hsnSacCode: '998315', unit: 'Month', price: 5000, gstRate: 18,
    isActive: true, category: 'Hosting',
    description: 'Managed cloud hosting services',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p4', name: 'SEO Optimization Package', type: 'SERVICE',
    hsnSacCode: '998372', unit: 'Month', price: 15000, gstRate: 18,
    isActive: true, category: 'Marketing',
    description: 'Complete SEO and digital marketing package',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p5', name: 'Laptop (Dell Inspiron)', type: 'PRODUCT',
    hsnSacCode: '847130', unit: 'Pcs', price: 55000, gstRate: 18,
    isActive: true, category: 'Hardware', stock: 12,
    description: '14" FHD Laptop, 16GB RAM, 512GB SSD',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p6', name: 'Annual Maintenance Contract', type: 'SERVICE',
    hsnSacCode: '998719', unit: 'Year', price: 25000, gstRate: 18,
    isActive: true, category: 'Support',
    description: 'Annual support and maintenance contract',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
  },
];

// ============ INVOICES ============
export const mockInvoices: Invoice[] = [
  {
    id: 'inv1', invoiceNumber: 'INV-2024-001', status: 'PAID', type: 'TAX_INVOICE', gstType: 'CGST_SGST',
    customer: mockCustomers[0], customerId: 'c1',
    invoiceDate: '2024-01-15', dueDate: '2024-02-14',
    items: [
      { id: 'item1', name: 'Web Development Services', hsnSacCode: '998314', quantity: 40, unit: 'Hours', price: 2000,
        discount: 10, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
        taxableAmount: 72000, cgst: 6480, sgst: 6480, igst: 0, cess: 0, totalAmount: 84960 },
    ],
    subTotal: 80000, totalDiscount: 8000, totalTaxableAmount: 72000,
    totalCGST: 6480, totalSGST: 6480, totalIGST: 0, totalCess: 0,
    totalTax: 12960, roundOff: 0, totalAmount: 84960, amountPaid: 84960, balanceDue: 0,
    irn: 'a2f4e6b8d0c2a4f6e8b0d2c4a6f8e0b2d4c6a8f0e2b4d6c8a0f2e4b6d8c0a2',
    ackNo: '112400029518712', ackDate: '2024-01-15T10:30:00Z',
    payments: [], notes: 'Thank you for your business!',
    termsAndConditions: 'Payment due within 30 days.',
    createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-02-10T00:00:00Z',
    sentAt: '2024-01-15T09:30:00Z', paidAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'inv2', invoiceNumber: 'INV-2024-002', status: 'SENT', type: 'TAX_INVOICE', gstType: 'IGST',
    customer: mockCustomers[2], customerId: 'c3',
    invoiceDate: '2024-02-01', dueDate: '2024-02-08',
    items: [
      { id: 'item2', name: 'Cloud Hosting (Monthly)', hsnSacCode: '998315', quantity: 3, unit: 'Month', price: 5000,
        discount: 0, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
        taxableAmount: 15000, cgst: 0, sgst: 0, igst: 2700, cess: 0, totalAmount: 17700 },
    ],
    subTotal: 15000, totalDiscount: 0, totalTaxableAmount: 15000,
    totalCGST: 0, totalSGST: 0, totalIGST: 2700, totalCess: 0,
    totalTax: 2700, roundOff: 0, totalAmount: 17700, amountPaid: 0, balanceDue: 17700,
    payments: [], notes: '',
    termsAndConditions: 'Payment due within 7 days.',
    createdAt: '2024-02-01T09:00:00Z', updatedAt: '2024-02-01T09:30:00Z',
    sentAt: '2024-02-01T09:30:00Z',
  },
  {
    id: 'inv3', invoiceNumber: 'INV-2024-003', status: 'OVERDUE', type: 'TAX_INVOICE', gstType: 'CGST_SGST',
    customer: mockCustomers[4], customerId: 'c5',
    invoiceDate: '2024-01-20', dueDate: '2024-02-19',
    items: [
      { id: 'item3', name: 'SEO Optimization Package', hsnSacCode: '998372', quantity: 3, unit: 'Month', price: 15000,
        discount: 5, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
        taxableAmount: 42750, cgst: 3847.5, sgst: 3847.5, igst: 0, cess: 0, totalAmount: 50445 },
    ],
    subTotal: 45000, totalDiscount: 2250, totalTaxableAmount: 42750,
    totalCGST: 3847.5, totalSGST: 3847.5, totalIGST: 0, totalCess: 0,
    totalTax: 7695, roundOff: 0.5, totalAmount: 50445, amountPaid: 0, balanceDue: 50445,
    payments: [], notes: 'Payment overdue. Please settle immediately.',
    termsAndConditions: 'Late payment charges of 2% per month applicable.',
    createdAt: '2024-01-20T09:00:00Z', updatedAt: '2024-01-20T09:30:00Z',
    sentAt: '2024-01-20T09:30:00Z',
  },
  {
    id: 'inv4', invoiceNumber: 'INV-2024-004', status: 'DRAFT', type: 'TAX_INVOICE', gstType: 'CGST_SGST',
    customer: mockCustomers[1], customerId: 'c2',
    invoiceDate: '2024-02-10', dueDate: '2024-02-25',
    items: [
      { id: 'item4', name: 'Mobile App Development', hsnSacCode: '998314', quantity: 20, unit: 'Hours', price: 2500,
        discount: 0, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
        taxableAmount: 50000, cgst: 4500, sgst: 4500, igst: 0, cess: 0, totalAmount: 59000 },
    ],
    subTotal: 50000, totalDiscount: 0, totalTaxableAmount: 50000,
    totalCGST: 4500, totalSGST: 4500, totalIGST: 0, totalCess: 0,
    totalTax: 9000, roundOff: 0, totalAmount: 59000, amountPaid: 0, balanceDue: 59000,
    payments: [], notes: 'Phase 1 development.',
    termsAndConditions: 'Payment due within 15 days.',
    createdAt: '2024-02-10T09:00:00Z', updatedAt: '2024-02-10T09:00:00Z',
  },
  {
    id: 'inv5', invoiceNumber: 'INV-2024-005', status: 'PARTIALLY_PAID', type: 'TAX_INVOICE', gstType: 'IGST',
    customer: mockCustomers[0], customerId: 'c1',
    invoiceDate: '2024-02-15', dueDate: '2024-03-16',
    items: [
      { id: 'item5', name: 'Annual Maintenance Contract', hsnSacCode: '998719', quantity: 1, unit: 'Year', price: 25000,
        discount: 0, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
        taxableAmount: 25000, cgst: 0, sgst: 0, igst: 4500, cess: 0, totalAmount: 29500 },
      { id: 'item6', name: 'Cloud Hosting (Monthly)', hsnSacCode: '998315', quantity: 6, unit: 'Month', price: 5000,
        discount: 10, discountType: 'PERCENT', gstRate: 18, cessRate: 0,
        taxableAmount: 27000, cgst: 0, sgst: 0, igst: 4860, cess: 0, totalAmount: 31860 },
    ],
    subTotal: 55000, totalDiscount: 3000, totalTaxableAmount: 52000,
    totalCGST: 0, totalSGST: 0, totalIGST: 9360, totalCess: 0,
    totalTax: 9360, roundOff: 0, totalAmount: 61360, amountPaid: 30000, balanceDue: 31360,
    payments: [], notes: '',
    termsAndConditions: 'Balance due within 30 days.',
    createdAt: '2024-02-15T09:00:00Z', updatedAt: '2024-02-20T00:00:00Z',
    sentAt: '2024-02-15T09:30:00Z',
  },
];

// ============ EXPENSES ============
export const mockExpenses: Expense[] = [
  {
    id: 'exp1', title: 'AWS Cloud Services', amount: 15000, gstAmount: 2700, totalAmount: 17700,
    category: 'SOFTWARE', vendor: 'Amazon Web Services', date: '2024-02-01',
    isRecurring: true, recurringPeriod: 'MONTHLY', paymentMethod: 'CREDIT_CARD',
    tags: ['Infrastructure', 'Cloud'],
    notes: 'Monthly AWS bill', createdAt: '2024-02-01T00:00:00Z', updatedAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'exp2', title: 'Team Lunch & Dinner', amount: 8500, totalAmount: 8500,
    category: 'FOOD', vendor: 'Various', date: '2024-02-08',
    isRecurring: false, paymentMethod: 'UPI',
    tags: ['Team', 'HR'],
    notes: 'Team outing - Q1 celebration', createdAt: '2024-02-08T00:00:00Z', updatedAt: '2024-02-08T00:00:00Z',
  },
  {
    id: 'exp3', title: 'Office Rent', amount: 45000, totalAmount: 45000,
    category: 'OFFICE', vendor: 'Property Solutions Pvt Ltd', date: '2024-02-01',
    isRecurring: true, recurringPeriod: 'MONTHLY', paymentMethod: 'BANK_TRANSFER',
    tags: ['Office', 'Fixed'],
    notes: 'Monthly office rent', createdAt: '2024-02-01T00:00:00Z', updatedAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'exp4', title: 'Flight Tickets - Client Visit', amount: 12500, gstAmount: 750, totalAmount: 13250,
    category: 'TRAVEL', vendor: 'MakeMyTrip', date: '2024-02-12',
    isRecurring: false, paymentMethod: 'CREDIT_CARD',
    tags: ['Travel', 'Client'],
    notes: 'Mumbai to Delhi for TechSolutions meeting', createdAt: '2024-02-12T00:00:00Z', updatedAt: '2024-02-12T00:00:00Z',
  },
  {
    id: 'exp5', title: 'Google Workspace', amount: 2000, gstAmount: 360, totalAmount: 2360,
    category: 'SOFTWARE', vendor: 'Google', date: '2024-02-01',
    isRecurring: true, recurringPeriod: 'MONTHLY', paymentMethod: 'CREDIT_CARD',
    tags: ['SaaS', 'Productivity'],
    notes: '10 user licenses', createdAt: '2024-02-01T00:00:00Z', updatedAt: '2024-02-01T00:00:00Z',
  },
];

// ============ PAYMENTS ============
export const mockPayments: Payment[] = [
  {
    id: 'pay1', invoiceId: 'inv1', invoiceNumber: 'INV-2024-001', customerId: 'c1',
    customerName: 'TechSolutions Pvt Ltd', amount: 84960, method: 'BANK_TRANSFER',
    status: 'SUCCESS', reference: 'NEFT/2024/02/10/001', transactionId: 'TXN240210001',
    paidAt: '2024-02-10T14:30:00Z', createdAt: '2024-02-10T14:30:00Z',
  },
  {
    id: 'pay2', invoiceId: 'inv5', invoiceNumber: 'INV-2024-005', customerId: 'c1',
    customerName: 'TechSolutions Pvt Ltd', amount: 30000, method: 'UPI',
    status: 'SUCCESS', reference: 'UPI/2024/02/20/001', transactionId: 'TXN240220002',
    notes: 'Partial payment', paidAt: '2024-02-20T10:15:00Z', createdAt: '2024-02-20T10:15:00Z',
  },
];

// ============ DASHBOARD STATS ============
export const mockDashboardStats: DashboardStats = {
  totalRevenue: 1297000,
  revenueGrowth: 23.5,
  totalInvoices: 69,
  invoicesGrowth: 18.2,
  pendingPayments: 163205,
  overdueAmount: 50445,
  totalCustomers: 5,
  customersGrowth: 12.5,
  totalExpenses: 87310,
  netProfit: 1209690,
  collectionRate: 87.4,
  avgInvoiceValue: 18797,
};

// ============ REVENUE CHART DATA ============
export const mockRevenueData: RevenueDataPoint[] = [
  { month: 'Aug', revenue: 85000, expenses: 45000, profit: 40000 },
  { month: 'Sep', revenue: 120000, expenses: 52000, profit: 68000 },
  { month: 'Oct', revenue: 98000, expenses: 48000, profit: 50000 },
  { month: 'Nov', revenue: 145000, expenses: 61000, profit: 84000 },
  { month: 'Dec', revenue: 180000, expenses: 72000, profit: 108000 },
  { month: 'Jan', revenue: 210000, expenses: 68000, profit: 142000 },
  { month: 'Feb', revenue: 245000, expenses: 87310, profit: 157690 },
];

// ============ NOTIFICATIONS ============
export const mockNotifications: Notification[] = [
  {
    id: 'n1', type: 'PAYMENT_RECEIVED', title: 'Payment Received',
    message: 'TechSolutions Pvt Ltd paid ₹30,000 for INV-2024-005',
    isRead: false, link: '/payments', createdAt: '2024-02-20T10:15:00Z',
  },
  {
    id: 'n2', type: 'INVOICE_OVERDUE', title: 'Invoice Overdue',
    message: 'INV-2024-003 for NextGen Startups is overdue by 5 days. Amount: ₹50,445',
    isRead: false, link: '/invoices/inv3', createdAt: '2024-02-24T09:00:00Z',
  },
  {
    id: 'n3', type: 'IRP_SUCCESS', title: 'e-Invoice Generated',
    message: 'IRN generated successfully for INV-2024-001. ACK: 112400029518712',
    isRead: true, link: '/invoices/inv1', createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'n4', type: 'PAYMENT_REMINDER', title: 'Payment Reminder Sent',
    message: 'Automatic payment reminder sent to NextGen Startups for INV-2024-003',
    isRead: true, link: '/invoices/inv3', createdAt: '2024-02-23T09:00:00Z',
  },
];

// ============ INDIAN STATES ============
export const indianStates = [
  { code: '01', name: 'Jammu & Kashmir' }, { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' }, { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' }, { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' }, { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' }, { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' }, { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' }, { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' }, { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' }, { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' }, { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' }, { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' }, { code: '24', name: 'Gujarat' },
  { code: '25', name: 'Dadra & Nagar Haveli' }, { code: '26', name: 'Daman & Diu' },
  { code: '27', name: 'Maharashtra' }, { code: '28', name: 'Andhra Pradesh (Old)' },
  { code: '29', name: 'Karnataka' }, { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' }, { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' }, { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman & Nicobar Islands' }, { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' }, { code: '38', name: 'Ladakh' },
];

// ============ GST RATES ============
export const gstRates = [0, 0.1, 0.25, 1, 1.5, 3, 5, 6, 7.5, 12, 18, 28];

// ============ UNIT OPTIONS ============
export const unitOptions = ['Pcs', 'Nos', 'Kg', 'Gm', 'Litre', 'ML', 'Meter', 'Feet', 'Sq.Ft', 'Hours', 'Days', 'Month', 'Year', 'Box', 'Set', 'Pair'];

// ============ STATUS CONFIG ============
export const statusConfig: Record<string, { label: string; className: string; dotColor: string }> = {
  DRAFT: { label: 'Draft', className: 'badge-gray', dotColor: '#9CA3AF' },
  SENT: { label: 'Sent', className: 'badge-primary', dotColor: '#6366F1' },
  PAID: { label: 'Paid', className: 'badge-success', dotColor: '#10B981' },
  OVERDUE: { label: 'Overdue', className: 'badge-danger', dotColor: '#F43F5E' },
  CANCELLED: { label: 'Cancelled', className: 'badge-gray', dotColor: '#6B7280' },
  PARTIALLY_PAID: { label: 'Partial', className: 'badge-warning', dotColor: '#F59E0B' },
  PENDING: { label: 'Pending', className: 'badge-warning', dotColor: '#F59E0B' },
  SUCCESS: { label: 'Success', className: 'badge-success', dotColor: '#10B981' },
  FAILED: { label: 'Failed', className: 'badge-danger', dotColor: '#F43F5E' },
  REFUNDED: { label: 'Refunded', className: 'badge-purple', dotColor: '#8B5CF6' },
};
