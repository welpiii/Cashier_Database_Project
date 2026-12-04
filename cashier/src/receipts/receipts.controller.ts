import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ReceiptsService } from './receipts.service';
import { createReceiptSchema, type CreateReceiptInput } from './receipt.schema';

@Controller('receipts')
export class ReceiptsController {
  constructor(private readonly receiptsService: ReceiptsService) {}

  @Post()
  create(@Body({ schema: createReceiptSchema }) body: CreateReceiptInput) {
    return this.receiptsService.create(body);
  }

  @Get()
  findAll() {
    return this.receiptsService.findAll();
  }

  @Get(':receiptNumber')
  findOne(@Param('receiptNumber') receiptNumber: string) {
    return this.receiptsService.findOne(receiptNumber);
  }
}
