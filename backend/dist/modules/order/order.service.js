"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("../../database/schemas/order.schema");
const product_schema_1 = require("../../database/schemas/product.schema");
const cart_schema_1 = require("../../database/schemas/cart.schema");
let OrderService = class OrderService {
    orderModel;
    productModel;
    cartModel;
    constructor(orderModel, productModel, cartModel) {
        this.orderModel = orderModel;
        this.productModel = productModel;
        this.cartModel = cartModel;
    }
    generateOrderId() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = 'DC-';
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
    async createOrder(userId, dto) {
        const orderItems = [];
        let subtotal = 0;
        let shopId = null;
        for (const item of dto.items) {
            const product = await this.productModel.findById(item.productId).exec();
            if (!product) {
                throw new common_1.NotFoundException(`Product ${item.productId} not found`);
            }
            if (!product.isActive) {
                throw new common_1.BadRequestException(`Product ${product.name} is not available`);
            }
            if (product.stock < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for ${product.name}`);
            }
            const price = product.discountPrice || product.price;
            subtotal += price * item.quantity;
            if (!shopId) {
                shopId = product.shopId;
            }
            else if (shopId.toString() !== product.shopId.toString()) {
                throw new common_1.BadRequestException('All items must belong to the same shop');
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
            throw new common_1.BadRequestException('No items to order');
        }
        const deliveryFee = 0;
        const tax = Math.round(subtotal * 0.18 * 100) / 100;
        const totalAmount = subtotal + deliveryFee + tax;
        const order = await this.orderModel.create({
            orderId: this.generateOrderId(),
            userId: new mongoose_2.Types.ObjectId(userId),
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
        await this.cartModel.findOneAndUpdate({ userId }, { $set: { items: [] } }).exec();
        return order;
    }
    async getOrders(userId) {
        return this.orderModel
            .find({ userId })
            .sort({ createdAt: -1 })
            .exec();
    }
    async getOrder(orderId) {
        const order = await this.orderModel.findById(orderId).exec();
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return order;
    }
    async getShopOrders(shopId) {
        return this.orderModel
            .find({ shopId })
            .sort({ createdAt: -1 })
            .populate('userId', 'name email')
            .exec();
    }
    async updateOrderStatus(orderId, status) {
        const validStatuses = [
            'processing',
            'shipped',
            'out_for_delivery',
            'delivered',
            'cancelled',
        ];
        if (!validStatuses.includes(status)) {
            throw new common_1.BadRequestException(`Invalid status: ${status}`);
        }
        const update = { deliveryStatus: status };
        if (status === 'delivered') {
            update.isDelivered = true;
            update.deliveredAt = new Date();
        }
        const order = await this.orderModel
            .findByIdAndUpdate(orderId, { $set: update }, { new: true })
            .exec();
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return order;
    }
    async cancelOrder(orderId) {
        const order = await this.orderModel.findById(orderId).exec();
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (order.deliveryStatus === 'shipped' ||
            order.deliveryStatus === 'delivered') {
            throw new common_1.BadRequestException('Cannot cancel order after it has been shipped');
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
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __param(2, (0, mongoose_1.InjectModel)(cart_schema_1.Cart.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], OrderService);
//# sourceMappingURL=order.service.js.map