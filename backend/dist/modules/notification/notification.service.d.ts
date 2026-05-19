interface Notification {
    userId: string;
    type: string;
    message: string;
    data?: any;
    createdAt: Date;
}
export declare class NotificationService {
    private readonly logger;
    private notifications;
    createNotification(userId: string, type: string, message: string, data?: any): Promise<Notification>;
    sendOrderConfirmation(userId: string, orderId: string, orderDetails: any): Promise<void>;
    sendShipmentUpdate(userId: string, orderId: string, status: string): Promise<void>;
    sendWelcomeEmail(userId: string, userName: string): Promise<void>;
    getNotifications(userId: string): Notification[];
}
export {};
