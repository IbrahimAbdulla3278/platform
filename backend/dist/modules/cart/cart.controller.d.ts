import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
export declare class CartController {
    private cartService;
    constructor(cartService: CartService);
    getCart(userId: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/cart.schema").CartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/cart.schema").Cart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    addToCart(userId: string, dto: AddToCartDto): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/cart.schema").CartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/cart.schema").Cart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    updateCartItem(userId: string, productId: string, quantity: number): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/cart.schema").CartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/cart.schema").Cart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    removeFromCart(userId: string, productId: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/cart.schema").CartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/cart.schema").Cart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
}
