import { Module } from '@nestjs/common';
import { IrpService } from './irp.service';
import { IrpController } from './irp.controller';

@Module({
  providers: [IrpService],
  controllers: [IrpController],
  exports: [IrpService],
})
export class IrpModule {}
