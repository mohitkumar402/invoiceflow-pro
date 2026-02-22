import { IsString, IsArray, IsEnum, IsOptional, IsBoolean, IsDateString, IsNumber, ValidateNested, IsUUID, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInvoiceItemDto {
  @ApiPropertyOptional() @IsOptional() @IsString() productId?: string;
  @ApiProperty() @IsString() name: string;
  @ApiPropertyOptional() @IsOptional() @IsString() description?: string;
  @ApiProperty() @IsString() hsnSacCode: string;
  @ApiProperty() @IsNumber() @Min(0.001) quantity: number;
  @ApiProperty() @IsString() unit: string;
  @ApiProperty() @IsNumber() @Min(0) price: number;
  @ApiProperty({ default: 0 }) @IsNumber() @Min(0) discount: number;
  @ApiProperty({ enum: ['PERCENT', 'AMOUNT'], default: 'PERCENT' }) @IsEnum(['PERCENT', 'AMOUNT']) discountType: string;
  @ApiProperty() @IsNumber() @Min(0) gstRate: number;
  @ApiProperty({ default: 0 }) @IsNumber() @Min(0) cessRate: number;
}

export class CreateInvoiceDto {
  @ApiProperty() @IsUUID() customerId: string;
  @ApiProperty({ enum: ['TAX_INVOICE', 'PROFORMA', 'CREDIT_NOTE', 'DEBIT_NOTE'], default: 'TAX_INVOICE' })
  @IsEnum(['TAX_INVOICE', 'PROFORMA', 'CREDIT_NOTE', 'DEBIT_NOTE']) type: string;

  @ApiProperty({ enum: ['CGST_SGST', 'IGST'], default: 'CGST_SGST' })
  @IsEnum(['CGST_SGST', 'IGST']) gstType: string;

  @ApiProperty() @IsDateString() invoiceDate: string;
  @ApiProperty() @IsDateString() dueDate: string;

  @ApiProperty({ type: [CreateInvoiceItemDto] })
  @IsArray() @ValidateNested({ each: true }) @Type(() => CreateInvoiceItemDto) items: CreateInvoiceItemDto[];

  @ApiPropertyOptional() @IsOptional() @IsString() notes?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() termsAndConditions?: string;
  @ApiProperty({ default: true }) @IsBoolean() roundOff: boolean;
}
