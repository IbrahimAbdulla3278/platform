import { Model, Types } from 'mongoose';
import { Review, ReviewDocument } from '../../database/schemas/review.schema';
import { ProductDocument } from '../../database/schemas/product.schema';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewService {
    private reviewModel;
    private productModel;
    constructor(reviewModel: Model<ReviewDocument>, productModel: Model<ProductDocument>);
    createReview(userId: string, productId: string, dto: CreateReviewDto): Promise<import("mongoose").Document<unknown, {}, ReviewDocument, {}, import("mongoose").DefaultSchemaOptions> & Review & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getProductReviews(productId: string): Promise<(import("mongoose").Document<unknown, {}, ReviewDocument, {}, import("mongoose").DefaultSchemaOptions> & Review & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    deleteReview(reviewId: string, userId: string): Promise<{
        message: string;
    }>;
    updateProductRating(productId: string): Promise<void>;
}
