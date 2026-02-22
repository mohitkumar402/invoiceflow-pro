import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, OneToMany, JoinColumn
} from 'typeorm';
import { Customer } from '../customers/customer.entity';

@Entity('invoice_items')
export class InvoiceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'invoice_id' })
  invoiceId: string;

  @Column({ name: 'product_id', nullable: true })
  productId: string;

  @Column()
  name: string;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ name: 'hsn_sac_code' })
  hsnSacCode: string;

  @Column({ type: 'decimal', precision: 10, scale: 3 })
  quantity: number;

  @Column()
  unit: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  price: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  discount: number;

  @Column({ name: 'discount_type', default: 'PERCENT' })
  discountType: 'PERCENT' | 'AMOUNT';

  @Column({ name: 'gst_rate', type: 'decimal', precision: 5, scale: 2 })
  gstRate: number;

  @Column({ name: 'cess_rate', type: 'decimal', precision: 5, scale: 2, default: 0 })
  cessRate: number;

  // Calculated fields
  @Column({ name: 'taxable_amount', type: 'decimal', precision: 15, scale: 2 })
  taxableAmount: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  cgst: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  sgst: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  igst: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  cess: number;

  @Column({ name: 'total_amount', type: 'decimal', precision: 15, scale: 2 })
  totalAmount: number;

  @Column({ name: 'sort_order', default: 0 })
  sortOrder: number;
}

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id' })
  tenantId: string;

  @Column({ name: 'invoice_number', unique: true })
  invoiceNumber: string;

  @Column({ default: 'DRAFT' })
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED' | 'PARTIALLY_PAID';

  @Column({ name: 'invoice_type', default: 'TAX_INVOICE' })
  type: 'TAX_INVOICE' | 'PROFORMA' | 'CREDIT_NOTE' | 'DEBIT_NOTE';

  @Column({ name: 'gst_type', default: 'CGST_SGST' })
  gstType: 'CGST_SGST' | 'IGST';

  @Column({ name: 'customer_id' })
  customerId: string;

  @ManyToOne(() => Customer, { eager: true })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ name: 'invoice_date', type: 'date' })
  invoiceDate: Date;

  @Column({ name: 'due_date', type: 'date' })
  dueDate: Date;

  // Financial fields
  @Column({ name: 'sub_total', type: 'decimal', precision: 15, scale: 2 })
  subTotal: number;

  @Column({ name: 'total_discount', type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalDiscount: number;

  @Column({ name: 'total_taxable_amount', type: 'decimal', precision: 15, scale: 2 })
  totalTaxableAmount: number;

  @Column({ name: 'total_cgst', type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalCGST: number;

  @Column({ name: 'total_sgst', type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalSGST: number;

  @Column({ name: 'total_igst', type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalIGST: number;

  @Column({ name: 'total_cess', type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalCess: number;

  @Column({ name: 'total_tax', type: 'decimal', precision: 15, scale: 2 })
  totalTax: number;

  @Column({ name: 'round_off', type: 'decimal', precision: 10, scale: 2, default: 0 })
  roundOff: number;

  @Column({ name: 'total_amount', type: 'decimal', precision: 15, scale: 2 })
  totalAmount: number;

  @Column({ name: 'amount_paid', type: 'decimal', precision: 15, scale: 2, default: 0 })
  amountPaid: number;

  @Column({ name: 'balance_due', type: 'decimal', precision: 15, scale: 2 })
  balanceDue: number;

  // IRP / e-Invoice fields
  @Column({ nullable: true, type: 'text' })
  irn: string;

  @Column({ name: 'ack_no', nullable: true })
  ackNo: string;

  @Column({ name: 'ack_date', nullable: true })
  ackDate: Date;

  @Column({ name: 'qr_code', nullable: true, type: 'text' })
  qrCode: string;

  @Column({ name: 'eway_bill_no', nullable: true })
  eWayBillNo: string;

  @Column({ name: 'irp_status', nullable: true })
  irpStatus: 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED';

  // Notes
  @Column({ nullable: true, type: 'text' })
  notes: string;

  @Column({ name: 'terms_and_conditions', nullable: true, type: 'text' })
  termsAndConditions: string;

  // PDF
  @Column({ name: 'pdf_url', nullable: true })
  pdfUrl: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'sent_at', nullable: true })
  sentAt: Date;

  @Column({ name: 'paid_at', nullable: true })
  paidAt: Date;
}
