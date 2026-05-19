import {
  Controller,
  Post,
  Body,
  Headers,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post('create-order')
  @UseGuards(JwtAuthGuard)
  async createOrder(
    @Body('amount') amount: number,
    @Body('currency') currency: string,
  ) {
    const data = await this.paymentService.createRazorpayOrder(
      amount,
      currency || 'INR',
    );
    return { success: true, data };
  }

  @Post('verify')
  @UseGuards(JwtAuthGuard)
  async verifyPayment(
    @Body('razorpayOrderId') razorpayOrderId: string,
    @Body('razorpayPaymentId') razorpayPaymentId: string,
    @Body('razorpaySignature') razorpaySignature: string,
    @Body('orderId') orderId: string,
  ) {
    const isValid = this.paymentService.verifyPayment(
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    );

    if (isValid) {
      await this.paymentService.processCODPayment(orderId);
    }

    return { success: true, data: { isValid } };
  }

  @Post('webhook')
  async handleWebhook(
    @Body() body: any,
    @Headers('x-razorpay-signature') signature: string,
  ) {
    const data = await this.paymentService.handleWebhook(body, signature);
    return { success: true, data };
  }
}
