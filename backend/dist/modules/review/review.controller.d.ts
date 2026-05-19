import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewController {
    private reviewService;
    constructor(reviewService: ReviewService);
    createReview(userId: string, productId: string, dto: CreateReviewDto): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/review.schema").ReviewDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/review.schema").Review & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    getProductReviews(productId: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/review.schema").ReviewDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/review.schema").Review & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    deleteReview(userId: string, id: string): Promise<{
        success: boolean;
        data: {
            message: string;
        };
    }>;
}
