import { PaymentService } from './payment.service';
export declare class PaymentController {
    private paymentService;
    constructor(paymentService: PaymentService);
    createOrder(amount: number, currency: string): Promise<{
        success: boolean;
        data: any;
    }>;
    verifyPayment(razorpayOrderId: string, razorpayPaymentId: string, razorpaySignature: string, orderId: string): Promise<{
        success: boolean;
        data: {
            isValid: boolean;
        };
    }>;
    handleWebhook(body: any, signature: string): Promise<{
        success: boolean;
        data: {
            received: boolean;
        };
    }>;
}
