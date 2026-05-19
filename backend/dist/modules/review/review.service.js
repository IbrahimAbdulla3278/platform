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
exports.ReviewService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const review_schema_1 = require("../../database/schemas/review.schema");
const product_schema_1 = require("../../database/schemas/product.schema");
let ReviewService = class ReviewService {
    reviewModel;
    productModel;
    constructor(reviewModel, productModel) {
        this.reviewModel = reviewModel;
        this.productModel = productModel;
    }
    async createReview(userId, productId, dto) {
        const product = await this.productModel.findById(productId).exec();
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        const existing = await this.reviewModel
            .findOne({ userId, productId })
            .exec();
        if (existing) {
            throw new common_1.BadRequestException('You have already reviewed this product');
        }
        const review = await this.reviewModel.create({
            userId: new mongoose_2.Types.ObjectId(userId),
            productId: new mongoose_2.Types.ObjectId(productId),
            shopId: product.shopId,
            rating: dto.rating,
            comment: dto.comment,
        });
        await this.updateProductRating(productId);
        return review;
    }
    async getProductReviews(productId) {
        return this.reviewModel
            .find({ productId })
            .populate('userId', 'name avatar')
            .sort({ createdAt: -1 })
            .exec();
    }
    async deleteReview(reviewId, userId) {
        const review = await this.reviewModel
            .findOneAndDelete({ _id: reviewId, userId })
            .exec();
        if (!review) {
            throw new common_1.NotFoundException('Review not found');
        }
        await this.updateProductRating(review.productId.toString());
        return { message: 'Review deleted successfully' };
    }
    async updateProductRating(productId) {
        const stats = await this.reviewModel
            .aggregate([
            { $match: { productId: new mongoose_2.Types.ObjectId(productId) } },
            {
                $group: {
                    _id: '$productId',
                    averageRating: { $avg: '$rating' },
                    totalReviews: { $sum: 1 },
                },
            },
        ])
            .exec();
        if (stats.length > 0) {
            await this.productModel
                .findByIdAndUpdate(productId, {
                $set: {
                    ratings: Math.round(stats[0].averageRating * 10) / 10,
                    totalReviews: stats[0].totalReviews,
                },
            })
                .exec();
        }
        else {
            await this.productModel
                .findByIdAndUpdate(productId, {
                $set: { ratings: 0, totalReviews: 0 },
            })
                .exec();
        }
    }
};
exports.ReviewService = ReviewService;
exports.ReviewService = ReviewService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(review_schema_1.Review.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], ReviewService);
//# sourceMappingURL=review.service.js.map