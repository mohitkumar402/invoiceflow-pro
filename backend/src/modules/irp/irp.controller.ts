import { Controller, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IrpService } from './irp.service';

@ApiTags('IRP')
@ApiBearerAuth()
@Controller('irp')
export class IrpController {
  constructor(private readonly irpService: IrpService) {}

  @Post('generate-irn/:invoiceId')
  @ApiOperation({ summary: 'Generate IRN for invoice via IRP' })
  generateIRN(@Param('invoiceId') invoiceId: string, @Body() invoice: any) {
    return this.irpService.generateIRN(invoice);
  }

  @Post('cancel-irn')
  @ApiOperation({ summary: 'Cancel IRN (within 24 hours)' })
  cancelIRN(@Body() body: { irn: string; reason: string }) {
    return this.irpService.cancelIRN(body.irn, body.reason);
  }

  @Post('build-payload')
  @ApiOperation({ summary: 'Preview IRP JSON payload for an invoice' })
  buildPayload(@Body() invoice: any) {
    return this.irpService.buildIrpPayload(invoice);
  }
}
