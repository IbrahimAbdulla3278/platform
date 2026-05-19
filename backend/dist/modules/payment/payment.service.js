"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const config_1 = require("@nestjs/config");
const order_schema_1 = require("../../database/schemas/order.schema");
const crypto = __importStar(require("crypto"));
const Razorpay = require('razorpay');
let PaymentService = class PaymentService {
    orderModel;
    configService;
    razorpay;
    constructor(orderModel, configService) {
        this.orderModel = orderModel;
        this.configService = configService;
        this.razorpay = new Razorpay({
            key_id: this.configService.get('razorpay.keyId'),
            key_secret: this.configService.get('razorpay.keySecret'),
        });
    }
    async createRazorpayOrder(amount, currency = 'INR') {
        try {
            const options = {
                amount: Math.round(amount * 100),
                currency,
                receipt: `receipt_${Date.now()}`,
            };
            const order = await this.razorpay.orders.create(options);
            return order;
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to create Razorpay order');
        }
    }
    verifyPayment(razorpayOrderId, razorpayPaymentId, razorpaySignature) {
        const secret = this.configService.get('razorpay.keySecret') || '';
        const body = razorpayOrderId + '|' + razorpayPaymentId;
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(body)
            .digest('hex');
        return expectedSignature === razorpaySignature;
    }
    async processCODPayment(orderId) {
        const order = await this.orderModel.findById(orderId).exec();
        if (!order) {
            throw new common_1.BadRequestException('Order not found');
        }
        order.paymentStatus = 'pending';
        order.paymentMethod = 'cod';
        await order.save();
        return order;
    }
    async handleWebhook(body, signature) {
        const secret = this.configService.get('razorpay.webhookSecret') || '';
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(JSON.stringify(body))
            .digest('hex');
        if (expectedSignature !== signature) {
            throw new common_1.BadRequestException('Invalid webhook signature');
        }
        const event = body.event;
        const payload = body.payload;
        switch (event) {
            case 'payment.captured': {
                const payment = payload.payment?.entity;
                if (payment) {
                    await this.orderModel
                        .findOneAndUpdate({ razorpayOrderId: payment.order_id }, {
                        $set: {
                            paymentStatus: 'paid',
                            isPaid: true,
                            razorpayPaymentId: payment.id,
                        },
                    })
                        .exec();
                }
                break;
            }
            case 'payment.failed': {
                const payment = payload.payment?.entity;
                if (payment) {
                    await this.orderModel
                        .findOneAndUpdate({ razorpayOrderId: payment.order_id }, { $set: { paymentStatus: 'failed' } })
                        .exec();
                }
                break;
            }
        }
        return { received: true };
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        config_1.ConfigService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map