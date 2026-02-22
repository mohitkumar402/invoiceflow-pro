import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, Like } from 'typeorm';
import { Invoice, InvoiceItem } from './invoice.entity';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private invoiceRepo: Repository<Invoice>,
    @InjectRepository(InvoiceItem)
    private itemRepo: Repository<InvoiceItem>,
  ) {}

  async findAll(tenantId: string, filters: {
    status?: string;
    customerId?: string;
    search?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }) {
    const { page = 1, limit = 20, status, customerId, search, startDate, endDate } = filters;

    const query = this.invoiceRepo
      .createQueryBuilder('invoice')
      .leftJoinAndSelect('invoice.customer', 'customer')
      .where('invoice.tenantId = :tenantId', { tenantId });

    if (status) query.andWhere('invoice.status = :status', { status });
    if (customerId) query.andWhere('invoice.customerId = :customerId', { customerId });
    if (search) {
      query.andWhere('(invoice.invoiceNumber ILIKE :s OR customer.name ILIKE :s)', { s: `%${search}%` });
    }
    if (startDate) query.andWhere('invoice.invoiceDate >= :startDate', { startDate });
    if (endDate) query.andWhere('invoice.invoiceDate <= :endDate', { endDate });

    const [data, total] = await query
      .orderBy('invoice.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string, tenantId: string): Promise<Invoice> {
    const invoice = await this.invoiceRepo.findOne({
      where: { id, tenantId },
      relations: ['customer'],
    });
    if (!invoice) throw new NotFoundException(`Invoice ${id} not found`);
    return invoice;
  }

  async create(dto: CreateInvoiceDto, tenantId: string): Promise<Invoice> {
    // Generate invoice number
    const count = await this.invoiceRepo.count({ where: { tenantId } });
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const invoiceNumber = `INV-${year}${month}-${String(count + 1).padStart(4, '0')}`;

    // Calculate totals
    const { totals, items } = this.calculateTotals(dto.items, dto.gstType, dto.roundOff);

    const invoice = this.invoiceRepo.create({
      tenantId,
      invoiceNumber,
      customerId: dto.customerId,
      type: dto.type,
      gstType: dto.gstType,
      invoiceDate: new Date(dto.invoiceDate),
      dueDate: new Date(dto.dueDate),
      notes: dto.notes,
      termsAndConditions: dto.termsAndConditions,
      status: 'DRAFT',
      ...totals,
    });

    const saved = await this.invoiceRepo.save(invoice);

    // Save items
    const itemEntities = items.map(item => this.itemRepo.create({ ...item, invoiceId: saved.id }));
    await this.itemRepo.save(itemEntities);

    return this.findOne(saved.id, tenantId);
  }

  async update(id: string, dto: UpdateInvoiceDto, tenantId: string): Promise<Invoice> {
    const invoice = await this.findOne(id, tenantId);
    if (invoice.status === 'PAID') throw new BadRequestException('Cannot edit a paid invoice');

    Object.assign(invoice, dto);
    await this.invoiceRepo.save(invoice);
    return this.findOne(id, tenantId);
  }

  async send(id: string, tenantId: string): Promise<Invoice> {
    const invoice = await this.findOne(id, tenantId);
    if (invoice.status !== 'DRAFT') throw new BadRequestException('Only draft invoices can be sent');

    invoice.status = 'SENT';
    invoice.sentAt = new Date();
    return this.invoiceRepo.save(invoice);
  }

  async markAsPaid(id: string, amount: number, tenantId: string): Promise<Invoice> {
    const invoice = await this.findOne(id, tenantId);

    invoice.amountPaid = Number(invoice.amountPaid) + amount;
    invoice.balanceDue = Number(invoice.totalAmount) - Number(invoice.amountPaid);

    if (invoice.balanceDue <= 0) {
      invoice.status = 'PAID';
      invoice.paidAt = new Date();
      invoice.balanceDue = 0;
    } else {
      invoice.status = 'PARTIALLY_PAID';
    }

    return this.invoiceRepo.save(invoice);
  }

  async cancel(id: string, tenantId: string): Promise<Invoice> {
    const invoice = await this.findOne(id, tenantId);
    if (invoice.status === 'PAID') throw new BadRequestException('Cannot cancel a paid invoice');
    invoice.status = 'CANCELLED';
    return this.invoiceRepo.save(invoice);
  }

  async updateOverdueStatus(tenantId: string): Promise<void> {
    await this.invoiceRepo
      .createQueryBuilder()
      .update(Invoice)
      .set({ status: 'OVERDUE' })
      .where('tenantId = :tenantId AND status = :status AND dueDate < :now', {
        tenantId, status: 'SENT', now: new Date(),
      })
      .execute();
  }

  async getDashboardStats(tenantId: string) {
    const [revenue, invoices, customers] = await Promise.all([
      this.invoiceRepo
        .createQueryBuilder('i')
        .select('SUM(i.totalAmount)', 'total')
        .where('i.tenantId = :tenantId AND i.status = :status', { tenantId, status: 'PAID' })
        .getRawOne(),
      this.invoiceRepo.count({ where: { tenantId } }),
      this.invoiceRepo
        .createQueryBuilder('i')
        .select('COUNT(DISTINCT i.customerId)', 'count')
        .where('i.tenantId = :tenantId', { tenantId })
        .getRawOne(),
    ]);

    return {
      totalRevenue: revenue?.total || 0,
      totalInvoices: invoices,
      totalCustomers: customers?.count || 0,
    };
  }

  private calculateTotals(items: any[], gstType: string, roundOff: boolean) {
    let subTotal = 0, totalDiscount = 0, totalTaxableAmount = 0;
    let totalCGST = 0, totalSGST = 0, totalIGST = 0, totalCess = 0;

    const processedItems = items.map(item => {
      const baseAmount = item.quantity * item.price;
      const discountAmt = item.discountType === 'PERCENT'
        ? (baseAmount * item.discount) / 100
        : item.discount;
      const taxableAmount = baseAmount - discountAmt;
      const gstAmount = (taxableAmount * item.gstRate) / 100;
      const cessAmount = (taxableAmount * (item.cessRate || 0)) / 100;
      const cgst = gstType === 'CGST_SGST' ? gstAmount / 2 : 0;
      const sgst = gstType === 'CGST_SGST' ? gstAmount / 2 : 0;
      const igst = gstType === 'IGST' ? gstAmount : 0;
      const totalAmount = taxableAmount + gstAmount + cessAmount;

      subTotal += baseAmount;
      totalDiscount += discountAmt;
      totalTaxableAmount += taxableAmount;
      totalCGST += cgst;
      totalSGST += sgst;
      totalIGST += igst;
      totalCess += cessAmount;

      return { ...item, taxableAmount, cgst, sgst, igst, cess: cessAmount, totalAmount };
    });

    const totalTax = totalCGST + totalSGST + totalIGST + totalCess;
    const totalBeforeRound = totalTaxableAmount + totalTax;
    const roundOffAmt = roundOff ? Math.round(totalBeforeRound) - totalBeforeRound : 0;
    const totalAmount = totalBeforeRound + roundOffAmt;

    return {
      totals: {
        subTotal, totalDiscount, totalTaxableAmount,
        totalCGST, totalSGST, totalIGST, totalCess, totalTax,
        roundOff: roundOffAmt, totalAmount, balanceDue: totalAmount,
      },
      items: processedItems,
    };
  }
}
