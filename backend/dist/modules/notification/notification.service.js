"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
let NotificationService = NotificationService_1 = class NotificationService {
    logger = new common_1.Logger(NotificationService_1.name);
    notifications = [];
    async createNotification(userId, type, message, data) {
        const notification = {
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
    async sendOrderConfirmation(userId, orderId, orderDetails) {
        const message = `Your order #${orderId} has been confirmed successfully. Total: ₹${orderDetails.totalAmount}`;
        await this.createNotification(userId, 'order_confirmation', message, {
            orderId,
            orderDetails,
        });
        this.logger.log(`Order confirmation sent to user ${userId} for order ${orderId}`);
    }
    async sendShipmentUpdate(userId, orderId, status) {
        const message = `Your order #${orderId} is now ${status.replace('_', ' ')}.`;
        await this.createNotification(userId, 'shipment_update', message, {
            orderId,
            status,
        });
        this.logger.log(`Shipment update sent to user ${userId} for order ${orderId}: ${status}`);
    }
    async sendWelcomeEmail(userId, userName) {
        const message = `Welcome to our platform, ${userName}! Start exploring products from our vendors.`;
        await this.createNotification(userId, 'welcome_email', message, {
            userName,
        });
        this.logger.log(`Welcome email sent to user ${userId}: ${userName}`);
    }
    getNotifications(userId) {
        return this.notifications.filter((n) => n.userId === userId);
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)()
], NotificationService);
//# sourceMappingURL=notification.service.js.map