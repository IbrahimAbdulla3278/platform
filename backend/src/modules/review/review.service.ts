import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Review, ReviewDocument } from '../../database/schemas/review.schema';
import {
  Product,
  ProductDocument,
} from '../../database/schemas/product.schema';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewService {
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<ReviewDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async createReview(userId: string, productId: string, dto: CreateReviewDto) {
    const product = await this.productModel.findById(productId).exec();
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const existing = await this.reviewModel
      .findOne({ userId, productId })
      .exec();
    if (existing) {
      throw new BadRequestException('You have already reviewed this product');
    }

    const review = await this.reviewModel.create({
      userId: new Types.ObjectId(userId),
      productId: new Types.ObjectId(productId),
      shopId: product.shopId,
      rating: dto.rating,
      comment: dto.comment,
    });

    await this.updateProductRating(productId);

    return review;
  }

  async getProductReviews(productId: string) {
    return this.reviewModel
      .find({ productId })
      .populate('userId', 'name avatar')
      .sort({ createdAt: -1 })
      .exec();
  }

  async deleteReview(reviewId: string, userId: string) {
    const review = await this.reviewModel
      .findOneAndDelete({ _id: reviewId, userId })
      .exec();
    if (!review) {
      throw new NotFoundException('Review not found');
    }

    await this.updateProductRating(review.productId.toString());

    return { message: 'Review deleted successfully' };
  }

  async updateProductRating(productId: string) {
    const stats = await this.reviewModel
      .aggregate([
        { $match: { productId: new Types.ObjectId(productId) } },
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
    } else {
      await this.productModel
        .findByIdAndUpdate(productId, {
          $set: { ratings: 0, totalReviews: 0 },
        })
        .exec();
    }
  }
}
