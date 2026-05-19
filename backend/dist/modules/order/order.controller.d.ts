import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
export declare class OrderController {
    private orderService;
    constructor(orderService: OrderService);
    createOrder(userId: string, dto: CreateOrderDto): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    getOrders(userId: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getShopOrders(userId: string): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getOrder(id: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    updateOrderStatus(id: string, status: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    cancelOrder(userId: string, id: string): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
}
