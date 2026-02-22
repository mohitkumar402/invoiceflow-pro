import {
  Controller, Get, Post, Put, Patch, Delete,
  Body, Param, Query, UseGuards, Req
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { InvoicesService } from './invoices.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@ApiTags('Invoices')
@ApiBearerAuth()
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all invoices with filters and pagination' })
  findAll(
    @Query('status') status?: string,
    @Query('customerId') customerId?: string,
    @Query('search') search?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    // In real app, tenantId comes from JWT: req.user.tenantId
    const tenantId = 'demo-tenant';
    return this.invoicesService.findAll(tenantId, { status, customerId, search, startDate, endDate, page, limit });
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  getDashboardStats() {
    return this.invoicesService.getDashboardStats('demo-tenant');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get invoice by ID' })
  findOne(@Param('id') id: string) {
    return this.invoicesService.findOne(id, 'demo-tenant');
  }

  @Post()
  @ApiOperation({ summary: 'Create a new invoice' })
  create(@Body() dto: CreateInvoiceDto) {
    return this.invoicesService.create(dto, 'demo-tenant');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update invoice' })
  update(@Param('id') id: string, @Body() dto: UpdateInvoiceDto) {
    return this.invoicesService.update(id, dto, 'demo-tenant');
  }

  @Patch(':id/send')
  @ApiOperation({ summary: 'Send invoice to customer' })
  send(@Param('id') id: string) {
    return this.invoicesService.send(id, 'demo-tenant');
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel invoice' })
  cancel(@Param('id') id: string) {
    return this.invoicesService.cancel(id, 'demo-tenant');
  }

  @Patch(':id/payment')
  @ApiOperation({ summary: 'Record payment for invoice' })
  recordPayment(@Param('id') id: string, @Body('amount') amount: number) {
    return this.invoicesService.markAsPaid(id, amount, 'demo-tenant');
  }
}
