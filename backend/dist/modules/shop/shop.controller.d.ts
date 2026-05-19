import { ShopService } from './shop.service';
import { CreateShopDto } from './dto/create-shop.dto';
export declare class ShopController {
    private shopService;
    constructor(shopService: ShopService);
    createShop(userId: string, dto: CreateShopDto): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    getShops(): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getTopRated(limit?: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getNew(limit?: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getMyShop(userId: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    getShopBySlug(slug: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    updateShop(id: string, dto: Partial<CreateShopDto>): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    uploadLogo(id: string, fileUrl: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    uploadBanner(id: string, fileUrl: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/shop.schema").ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/shop.schema").Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
}
