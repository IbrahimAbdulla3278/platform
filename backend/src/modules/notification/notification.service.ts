import { Injectable, Logger } from '@nestjs/common';

interface Notification {
  userId: string;
  type: string;
  message: string;
  data?: any;
  createdAt: Date;
}

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  private notifications: Notification[] = [];

  async createNotification(
    userId: string,
    type: string,
    message: string,
    data?: any,
  ): Promise<Notification> {
    const notification: Notification = {
      userId,
      type,
      message,
      data,
      createdAt: new Date(),
    };

    this.notifications.push(notification);
    this.logger.log(`Notification created: [${type}] ${message}`);

    return notification;
  }

  async sendOrderConfirmation(
    userId: string,
    orderId: string,
    orderDetails: any,
  ): Promise<void> {
    const message = `Your order #${orderId} has been confirmed successfully. Total: ₹${orderDetails.totalAmount}`;
    await this.createNotification(userId, 'order_confirmation', message, {
      orderId,
      orderDetails,
    });
    this.logger.log(`Order confirmation sent to user ${userId} for order ${orderId}`);
  }

  async sendShipmentUpdate(
    userId: string,
    orderId: string,
    status: string,
  ): Promise<void> {
    const message = `Your order #${orderId} is now ${status.replace('_', ' ')}.`;
    await this.createNotification(userId, 'shipment_update', message, {
      orderId,
      status,
    });
    this.logger.log(`Shipment update sent to user ${userId} for order ${orderId}: ${status}`);
  }

  async sendWelcomeEmail(userId: string, userName: string): Promise<void> {
    const message = `Welcome to our platform, ${userName}! Start exploring products from our vendors.`;
    await this.createNotification(userId, 'welcome_email', message, {
      userName,
    });
    this.logger.log(`Welcome email sent to user ${userId}: ${userName}`);
  }

  getNotifications(userId: string): Notification[] {
    return this.notifications.filter((n) => n.userId === userId);
  }
}
