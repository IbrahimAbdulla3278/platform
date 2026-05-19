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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../../database/schemas/user.schema");
const product_schema_1 = require("../../database/schemas/product.schema");
let UserService = class UserService {
    userModel;
    productModel;
    constructor(userModel, productModel) {
        this.userModel = userModel;
        this.productModel = productModel;
    }
    async getProfile(id) {
        const user = await this.userModel.findById(id).exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const userObj = user.toObject();
        const { password, refreshToken, ...sanitized } = userObj;
        return sanitized;
    }
    async updateProfile(id, dto) {
        const user = await this.userModel
            .findByIdAndUpdate(id, { $set: dto }, { new: true })
            .exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const userObj = user.toObject();
        const { password, refreshToken, ...sanitized } = userObj;
        return sanitized;
    }
    async addToWishlist(userId, productId) {
        const product = await this.productModel.findById(productId).exec();
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        const user = await this.userModel.findById(userId).exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        if (user.wishlist.some((id) => id.toString() === productId)) {
            throw new common_1.BadRequestException('Product already in wishlist');
        }
        user.wishlist.push(new mongoose_2.Types.ObjectId(productId));
        await user.save();
        return user.wishlist;
    }
    async removeFromWishlist(userId, productId) {
        const user = await this.userModel.findById(userId).exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
        await user.save();
        return user.wishlist;
    }
    async getWishlist(userId) {
        const user = await this.userModel
            .findById(userId)
            .populate('wishlist')
            .exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return user.wishlist;
    }
    async addAddress(userId, dto) {
        const user = await this.userModel.findById(userId).exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        user.addresses.push(dto);
        await user.save();
        return user.addresses;
    }
    async updateAddress(userId, addressId, dto) {
        const user = await this.userModel.findById(userId).exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const address = user.addresses.id(addressId);
        if (!address)
            throw new common_1.NotFoundException('Address not found');
        Object.assign(address, dto);
        await user.save();
        return user.addresses;
    }
    async deleteAddress(userId, addressId) {
        const user = await this.userModel.findById(userId).exec();
        if (!user)
            throw new common_1.NotFoundException('User not found');
        user.addresses = user.addresses.filter((addr) => addr._id.toString() !== addressId);
        await user.save();
        return user.addresses;
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], UserService);
//# sourceMappingURL=user.service.js.map