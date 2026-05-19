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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const cart_schema_1 = require("../../database/schemas/cart.schema");
const product_schema_1 = require("../../database/schemas/product.schema");
let CartService = class CartService {
    cartModel;
    productModel;
    constructor(cartModel, productModel) {
        this.cartModel = cartModel;
        this.productModel = productModel;
    }
    async getCart(userId) {
        let cart = await this.cartModel
            .findOne({ userId })
            .populate('items.productId', 'name price images stock shopId')
            .exec();
        if (!cart) {
            cart = await this.cartModel.create({ userId, items: [] });
        }
        return cart;
    }
    async addToCart(userId, productId, quantity) {
        const product = await this.productModel.findById(productId).exec();
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        if (!product.isActive) {
            throw new common_1.BadRequestException('Product is not available');
        }
        if (product.stock < quantity) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        let cart = await this.cartModel.findOne({ userId }).exec();
        if (!cart) {
            cart = await this.cartModel.create({ userId, items: [] });
        }
        const existingItem = cart.items.find((item) => item.productId.toString() === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
            if (existingItem.quantity > product.stock) {
                throw new common_1.BadRequestException('Insufficient stock');
            }
        }
        else {
            cart.items.push({
                productId: new mongoose_2.Types.ObjectId(productId),
                shopId: product.shopId,
                name: product.name,
                price: product.discountPrice || product.price,
                quantity,
                image: product.images?.[0] || '',
            });
        }
        await cart.save();
        return this.getCart(userId);
    }
    async updateCartItem(userId, productId, quantity) {
        const cart = await this.cartModel.findOne({ userId }).exec();
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        if (quantity <= 0) {
            cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
        }
        else {
            const item = cart.items.find((item) => item.productId.toString() === productId);
            if (!item) {
                throw new common_1.NotFoundException('Item not found in cart');
            }
            item.quantity = quantity;
        }
        await cart.save();
        return this.getCart(userId);
    }
    async removeFromCart(userId, productId) {
        const cart = await this.cartModel.findOne({ userId }).exec();
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
        await cart.save();
        return this.getCart(userId);
    }
    async clearCart(userId) {
        const cart = await this.cartModel.findOne({ userId }).exec();
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        cart.items = [];
        await cart.save();
        return cart;
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(cart_schema_1.Cart.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], CartService);
//# sourceMappingURL=cart.service.js.map