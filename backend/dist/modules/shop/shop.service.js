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
exports.ShopService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const shop_schema_1 = require("../../database/schemas/shop.schema");
let ShopService = class ShopService {
    shopModel;
    constructor(shopModel) {
        this.shopModel = shopModel;
    }
    generateSlug(name) {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
    async createShop(ownerId, dto) {
        const slug = this.generateSlug(dto.shopName);
        const existing = await this.shopModel.findOne({ slug }).exec();
        if (existing) {
            throw new common_1.BadRequestException('Shop with this name already exists');
        }
        const address = {};
        if (dto.street)
            address.street = dto.street;
        if (dto.city)
            address.city = dto.city;
        if (dto.state)
            address.state = dto.state;
        if (dto.zip)
            address.zip = dto.zip;
        if (dto.country)
            address.country = dto.country;
        const shop = await this.shopModel.create({
            ownerId,
            shopName: dto.shopName,
            slug,
            description: dto.description,
            category: dto.category,
            address: Object.keys(address).length > 0 ? address : undefined,
            contactEmail: dto.contactEmail,
            contactPhone: dto.contactPhone,
        });
        return shop;
    }
    async getShops() {
        return this.shopModel.find({ isActive: true }).populate('ownerId', 'name email').exec();
    }
    async getShopBySlug(slug) {
        const shop = await this.shopModel
            .findOne({ slug, isActive: true })
            .populate('ownerId', 'name email')
            .exec();
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return shop;
    }
    async getMyShop(ownerId) {
        const shop = await this.shopModel
            .findOne({ ownerId })
            .exec();
        if (!shop)
            throw new common_1.NotFoundException('No shop found for this user');
        return shop;
    }
    async updateShop(shopId, dto) {
        const updateData = { ...dto };
        if (dto.shopName) {
            updateData.slug = this.generateSlug(dto.shopName);
        }
        const address = {};
        if (dto.street)
            address.street = dto.street;
        if (dto.city)
            address.city = dto.city;
        if (dto.state)
            address.state = dto.state;
        if (dto.zip)
            address.zip = dto.zip;
        if (dto.country)
            address.country = dto.country;
        if (Object.keys(address).length > 0) {
            updateData.address = address;
        }
        delete updateData.street;
        delete updateData.city;
        delete updateData.state;
        delete updateData.zip;
        delete updateData.country;
        const shop = await this.shopModel
            .findByIdAndUpdate(shopId, { $set: updateData }, { new: true })
            .exec();
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return shop;
    }
    async getTopRatedShops(limit = 10) {
        return this.shopModel
            .find({ isActive: true })
            .sort({ rating: -1 })
            .limit(limit)
            .exec();
    }
    async getNewShops(limit = 10) {
        return this.shopModel
            .find({ isActive: true })
            .sort({ createdAt: -1 })
            .limit(limit)
            .exec();
    }
    async uploadLogo(shopId, fileUrl) {
        const shop = await this.shopModel
            .findByIdAndUpdate(shopId, { $set: { logo: fileUrl } }, { new: true })
            .exec();
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return shop;
    }
    async uploadBanner(shopId, fileUrl) {
        const shop = await this.shopModel
            .findByIdAndUpdate(shopId, { $set: { banner: fileUrl } }, { new: true })
            .exec();
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return shop;
    }
};
exports.ShopService = ShopService;
exports.ShopService = ShopService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(shop_schema_1.Shop.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ShopService);
//# sourceMappingURL=shop.service.js.map