import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

/**
 * IRP Adapter — Integrates with GSTN e-Invoice IRP API
 *
 * Flow:
 * 1. Prepare invoice JSON in IRP schema format
 * 2. POST to IRP API (sandbox or production)
 * 3. Parse response: IRN, AckNo, AckDt, SignedQRCode, SignedInvoice
 * 4. Store IRN + QR on invoice record
 * 5. Embed QR in PDF
 *
 * IRP Sandbox: https://einv-apisandbox.nic.in
 * IRP Prod: https://einvoice1-prod.nic.in (or via GSP)
 */
@Injectable()
export class IrpService {
  private readonly logger = new Logger(IrpService.name);

  // NIC IRP Sandbox endpoint
  private readonly SANDBOX_URL = 'https://einv-apisandbox.nic.in/eivital/v1.04/auth';
  private readonly GEN_IRN_URL = 'https://einv-apisandbox.nic.in/eicore/v1.03/Invoice';

  constructor(
    private readonly config: ConfigService,
  ) {}

  /**
   * Build IRP-compatible invoice JSON payload
   * Schema reference: GSTN e-Invoice schema v1.1
   */
  buildIrpPayload(invoice: any): object {
    const tran = {
      TaxSch: 'GST',
      SupTyp: invoice.gstType === 'IGST' ? 'EXPWP' : 'B2B',
      RegRev: 'N',
      EcmGstn: null,
      IgstOnIntra: 'N',
    };

    const docDet = {
      Typ: invoice.type === 'CREDIT_NOTE' ? 'CRN' : invoice.type === 'DEBIT_NOTE' ? 'DBN' : 'INV',
      No: invoice.invoiceNumber,
      Dt: new Date(invoice.invoiceDate).toLocaleDateString('en-GB').replace(/\//g, '/'),
    };

    const sellerDet = {
      Gstin: this.config.get('BUSINESS_GSTIN', '27AABCT1234Z1Z5'),
      LglNm: this.config.get('BUSINESS_NAME', 'InvoiceFlow Pro Ltd'),
      Addr1: '402, Tech Park',
      Loc: 'Mumbai',
      Pin: 400001,
      Stcd: '27',
    };

    const buyerDet = {
      Gstin: invoice.customer.gstin || 'URP',
      LglNm: invoice.customer.name,
      Addr1: invoice.customer.addressLine1,
      Loc: invoice.customer.city,
      Pin: parseInt(invoice.customer.pincode) || 000000,
      Stcd: invoice.customer.stateCode,
      Pos: invoice.customer.stateCode,
    };

    const itemList = invoice.items.map((item: any, i: number) => ({
      SlNo: String(i + 1),
      PrdDesc: item.name,
      IsServc: item.unit === 'Hours' || item.unit === 'Month' || item.unit === 'Year' || item.unit === 'Days' ? 'Y' : 'N',
      HsnCd: item.hsnSacCode,
      Qty: item.quantity,
      Unit: item.unit.toUpperCase().substring(0, 3),
      UnitPrice: item.price,
      TotAmt: item.quantity * item.price,
      Discount: item.taxableAmount < item.quantity * item.price ? (item.quantity * item.price) - item.taxableAmount : 0,
      AssAmt: item.taxableAmount,
      GstRt: item.gstRate,
      IgstAmt: item.igst,
      CgstAmt: item.cgst,
      SgstAmt: item.sgst,
      CesRt: item.cessRate,
      CesAmt: item.cess,
      TotItemVal: item.totalAmount,
    }));

    const valDet = {
      AssVal: invoice.totalTaxableAmount,
      CgstVal: invoice.totalCGST,
      SgstVal: invoice.totalSGST,
      IgstVal: invoice.totalIGST,
      CesVal: invoice.totalCess,
      Discount: invoice.totalDiscount,
      RndOffAmt: invoice.roundOff,
      TotInvVal: invoice.totalAmount,
    };

    return {
      Version: '1.1',
      TranDtls: tran,
      DocDtls: docDet,
      SellerDtls: sellerDet,
      BuyerDtls: buyerDet,
      ItemList: itemList,
      ValDtls: valDet,
    };
  }

  /**
   * Submit invoice to IRP and get IRN
   * Returns { irn, ackNo, ackDate, qrCode, signedInvoice }
   */
  async generateIRN(invoice: any): Promise<{
    irn: string;
    ackNo: string;
    ackDate: Date;
    qrCode: string;
    signedInvoice: string;
  }> {
    const payload = this.buildIrpPayload(invoice);
    this.logger.log(`Submitting invoice ${invoice.invoiceNumber} to IRP`);

    try {
      // In production: make actual API call to IRP
      // const token = await this.getIrpToken();
      // const response = await firstValueFrom(
      //   this.http.post(this.GEN_IRN_URL, payload, {
      //     headers: { 'user_name': ..., 'password': ..., 'gstin': ..., 'AuthToken': token }
      //   })
      // );

      // For demo/development, return mock IRN
      const mockIrn = Array.from({ length: 64 }, () =>
        '0123456789abcdef'[Math.floor(Math.random() * 16)]
      ).join('');

      const ackNo = `1124${Date.now().toString().slice(-12)}`;

      this.logger.log(`IRN generated: ${mockIrn.substring(0, 20)}...`);

      return {
        irn: mockIrn,
        ackNo,
        ackDate: new Date(),
        qrCode: `https://einvoice1.gst.gov.in/Others/VSignedQRCode?IRN=${mockIrn}`,
        signedInvoice: JSON.stringify(payload),
      };
    } catch (error) {
      this.logger.error(`IRP submission failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Cancel IRN (within 24 hours of generation)
   */
  async cancelIRN(irn: string, reason: string): Promise<void> {
    this.logger.log(`Cancelling IRN: ${irn}, Reason: ${reason}`);
    // POST to IRP cancel endpoint
    // Reason codes: 1=Duplicate, 2=Data Entry Mistake, 3=Order Cancelled, 4=Other
  }

  /**
   * Get IRP authentication token
   */
  private async getIrpToken(): Promise<string> {
    // Authenticate with IRP using GSTIN + credentials
    // Cache token (valid for 6 hours)
    return 'mock-token';
  }
}
