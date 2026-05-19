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
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const product_schema_1 = require("../../database/schemas/product.schema");
let ProductService = class ProductService {
    productModel;
    constructor(productModel) {
        this.productModel = productModel;
    }
    async createProduct(shopId, dto) {
        const product = await this.productModel.create({
            ...dto,
            shopId,
        });
        return product;
    }
    async getProducts(query) {
        const { search, category, shopId, minPrice, maxPrice, sort, page = 1, limit = 20, } = query;
        const filter = { isActive: true };
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }
        if (category)
            filter.category = category;
        if (shopId)
            filter.shopId = shopId;
        if (minPrice !== undefined || maxPrice !== undefined) {
            filter.price = {};
            if (minPrice !== undefined)
                filter.price.$gte = minPrice;
            if (maxPrice !== undefined)
                filter.price.$lte = maxPrice;
        }
        let sortOption = { createdAt: -1 };
        if (sort === 'price_asc')
            sortOption = { price: 1 };
        else if (sort === 'price_desc')
            sortOption = { price: -1 };
        else if (sort === 'newest')
            sortOption = { createdAt: -1 };
        else if (sort === 'oldest')
            sortOption = { createdAt: 1 };
        else if (sort === 'popular')
            sortOption = { sold: -1 };
        else if (sort === 'rating')
            sortOption = { ratings: -1 };
        const skip = (page - 1) * limit;
        const [products, total] = await Promise.all([
            this.productModel
                .find(filter)
                .sort(sortOption)
                .skip(skip)
                .limit(limit)
                .populate('shopId', 'shopName slug')
                .exec(),
            this.productModel.countDocuments(filter).exec(),
        ]);
        return {
            products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }
    async getProduct(id) {
        const product = await this.productModel
            .findById(id)
            .populate('shopId', 'shopName slug logo')
            .exec();
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async getShopProducts(shopId, query) {
        const { page = 1, limit = 20 } = query;
        const filter = { shopId, isActive: true };
        const skip = (page - 1) * limit;
        const [products, total] = await Promise.all([
            this.productModel
                .find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .exec(),
            this.productModel.countDocuments(filter).exec(),
        ]);
        return {
            products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }
    async updateProduct(id, dto) {
        const product = await this.productModel
            .findByIdAndUpdate(id, { $set: dto }, { new: true })
            .exec();
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async deleteProduct(id) {
        const product = await this.productModel.findByIdAndDelete(id).exec();
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return { message: 'Product deleted successfully' };
    }
    async getTrendingProducts(limit = 10) {
        return this.productModel
            .find({ isActive: true })
            .sort({ sold: -1 })
            .limit(limit)
            .populate('shopId', 'shopName slug')
            .exec();
    }
    async searchProducts(query) {
        return this.productModel
            .find({ $text: { $search: query }, isActive: true }, { score: { $meta: 'textScore' } })
            .sort({ score: { $meta: 'textScore' } })
            .populate('shopId', 'shopName slug')
            .exec();
    }
    async getProductsByCategory(category, limit = 20) {
        return this.productModel
            .find({ category, isActive: true })
            .sort({ createdAt: -1 })
            .limit(limit)
            .populate('shopId', 'shopName slug')
            .exec();
    }
};
exports.ProductService = ProductService;
exports.ProductService = ProductService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ProductService);
//# sourceMappingURL=product.service.js.map