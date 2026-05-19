import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderDocument } from '../../database/schemas/order.schema';
import {
  Product,
  ProductDocument,
} from '../../database/schemas/product.schema';
import { Cart, CartDocument } from '../../database/schemas/cart.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import * as crypto from 'crypto';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
  ) {}

  generateOrderId(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'DC-';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  async createOrder(userId: string, dto: CreateOrderDto) {
    const orderItems = [];
    let subtotal = 0;
    let shopId: Types.ObjectId | null = null;

    for (const item of dto.items) {
      const product = await this.productModel.findById(item.productId).exec();
      if (!product) {
        throw new NotFoundException(`Product ${item.productId} not found`);
      }

      if (!product.isActive) {
        throw new BadRequestException(`Product ${product.name} is not available`);
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for ${product.name}`,
        );
      }

      const price = product.discountPrice || product.price;
      subtotal += price * item.quantity;

      if (!shopId) {
        shopId = product.shopId;
      } else if (shopId.toString() !== product.shopId.toString()) {
        throw new BadRequestException(
          'All items must belong to the same shop',
        );
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price,
        quantity: item.quantity,
        image: product.images?.[0] || '',
      });
    }

    if (!shopId) {
      throw new BadRequestException('No items to order');
    }

    const deliveryFee = 0;
    const tax = Math.round(subtotal * 0.18 * 100) / 100;
    const totalAmount = subtotal + deliveryFee + tax;

    const order = await this.orderModel.create({
      orderId: this.generateOrderId(),
      userId: new Types.ObjectId(userId),
      shopId,
      items: orderItems,
      shippingAddress: dto.shippingAddress,
      paymentMethod: dto.paymentMethod,
      subtotal,
      deliveryFee,
      tax,
      totalAmount,
      paymentStatus: dto.paymentMethod === 'cod' ? 'pending' : 'pending',
    });

    for (const item of dto.items) {
      await this.productModel
        .findByIdAndUpdate(item.productId, {
          $inc: { stock: -item.quantity, sold: item.quantity },
        })
        .exec();
    }

    await this.cartModel.findOneAndUpdate(
      { userId },
      { $set: { items: [] } },
    ).exec();

    return order;
  }

  async getOrders(userId: string) {
    return this.orderModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async getOrder(orderId: string) {
    const order = await this.orderModel.findById(orderId).exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async getShopOrders(shopId: string) {
    return this.orderModel
      .find({ shopId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email')
      .exec();
  }

  async updateOrderStatus(orderId: string, status: string) {
    const validStatuses = [
      'processing',
      'shipped',
      'out_for_delivery',
      'delivered',
      'cancelled',
    ];
    if (!validStatuses.includes(status)) {
      throw new BadRequestException(`Invalid status: ${status}`);
    }

    const update: any = { deliveryStatus: status };
    if (status === 'delivered') {
      update.isDelivered = true;
      update.deliveredAt = new Date();
    }

    const order = await this.orderModel
      .findByIdAndUpdate(orderId, { $set: update }, { new: true })
      .exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async cancelOrder(orderId: string) {
    const order = await this.orderModel.findById(orderId).exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (
      order.deliveryStatus === 'shipped' ||
      order.deliveryStatus === 'delivered'
    ) {
      throw new BadRequestException('Cannot cancel order after it has been shipped');
    }

    order.deliveryStatus = 'cancelled';
    await order.save();

    for (const item of order.items) {
      await this.productModel
        .findByIdAndUpdate(item.productId, {
          $inc: { stock: item.quantity, sold: -item.quantity },
        })
        .exec();
    }

    return order;
  }
}
