import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { Order, OrderDocument } from '../../database/schemas/order.schema';
import * as crypto from 'crypto';

const Razorpay = require('razorpay');

@Injectable()
export class PaymentService {
  private razorpay: any;

  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private configService: ConfigService,
  ) {
    this.razorpay = new Razorpay({
      key_id: this.configService.get<string>('razorpay.keyId'),
      key_secret: this.configService.get<string>('razorpay.keySecret'),
    });
  }

  async createRazorpayOrder(amount: number, currency: string = 'INR') {
    try {
      const options = {
        amount: Math.round(amount * 100),
        currency,
        receipt: `receipt_${Date.now()}`,
      };
      const order = await this.razorpay.orders.create(options);
      return order;
    } catch (error) {
      throw new InternalServerErrorException(
        'Failed to create Razorpay order',
      );
    }
  }

  verifyPayment(
    razorpayOrderId: string,
    razorpayPaymentId: string,
    razorpaySignature: string,
  ): boolean {
    const secret = this.configService.get<string>('razorpay.keySecret') || '';
    const body = razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex');

    return expectedSignature === razorpaySignature;
  }

  async processCODPayment(orderId: string) {
    const order = await this.orderModel.findById(orderId).exec();
    if (!order) {
      throw new BadRequestException('Order not found');
    }

    order.paymentStatus = 'pending';
    order.paymentMethod = 'cod';
    await order.save();
    return order;
  }

  async handleWebhook(body: any, signature: string) {
    const secret = this.configService.get<string>('razorpay.webhookSecret') || '';
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(body))
      .digest('hex');

    if (expectedSignature !== signature) {
      throw new BadRequestException('Invalid webhook signature');
    }

    const event = body.event;
    const payload = body.payload;

    switch (event) {
      case 'payment.captured': {
        const payment = payload.payment?.entity;
        if (payment) {
          await this.orderModel
            .findOneAndUpdate(
              { razorpayOrderId: payment.order_id },
              {
                $set: {
                  paymentStatus: 'paid',
                  isPaid: true,
                  razorpayPaymentId: payment.id,
                },
              },
            )
            .exec();
        }
        break;
      }
      case 'payment.failed': {
        const payment = payload.payment?.entity;
        if (payment) {
          await this.orderModel
            .findOneAndUpdate(
              { razorpayOrderId: payment.order_id },
              { $set: { paymentStatus: 'failed' } },
            )
            .exec();
        }
        break;
      }
    }

    return { received: true };
  }
}
