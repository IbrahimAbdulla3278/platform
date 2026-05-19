import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductDto } from './dto/query-product.dto';
export declare class ProductController {
    private productService;
    constructor(productService: ProductService);
    createProduct(userId: string, dto: CreateProductDto): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    getProducts(query: QueryProductDto): Promise<{
        success: boolean;
        data: {
            products: (import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            } & {
                id: string;
            })[];
            pagination: {
                page: number;
                limit: number;
                total: number;
                pages: number;
            };
        };
    }>;
    getTrending(limit?: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    searchProducts(q: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getByCategory(category: string, limit?: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getProduct(id: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    updateProduct(id: string, dto: Partial<CreateProductDto>): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/product.schema").ProductDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    deleteProduct(id: string): Promise<{
        success: boolean;
        data: {
            message: string;
        };
    }>;
}
