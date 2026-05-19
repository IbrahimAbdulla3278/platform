import { Model } from 'mongoose';
import { Shop, ShopDocument } from '../../database/schemas/shop.schema';
import { CreateShopDto } from './dto/create-shop.dto';
export declare class ShopService {
    private shopModel;
    constructor(shopModel: Model<ShopDocument>);
    private generateSlug;
    createShop(ownerId: string, dto: CreateShopDto): Promise<import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getShops(): Promise<(import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    getShopBySlug(slug: string): Promise<import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getMyShop(ownerId: string): Promise<import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateShop(shopId: string, dto: Partial<CreateShopDto>): Promise<import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getTopRatedShops(limit?: number): Promise<(import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    getNewShops(limit?: number): Promise<(import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    uploadLogo(shopId: string, fileUrl: string): Promise<import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    uploadBanner(shopId: string, fileUrl: string): Promise<import("mongoose").Document<unknown, {}, ShopDocument, {}, import("mongoose").DefaultSchemaOptions> & Shop & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
