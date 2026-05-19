import { UserService } from './user.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { AddressDto } from './dto/address.dto';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    getProfile(userId: string): Promise<{
        success: boolean;
        data: {
            name: string;
            email: string;
            role: string;
            avatar: string;
            wishlist: import("mongoose").Types.ObjectId[];
            addresses: import("../../database/schemas/user.schema").Address[];
            isEmailVerified: boolean;
            otp: string;
            otpExpiry: Date;
            _id: import("mongoose").Types.ObjectId;
            $locals: Record<string, unknown>;
            $op: "save" | "validate" | "remove" | null;
            $where: Record<string, unknown>;
            baseModelName?: string;
            collection: import("mongoose").Collection;
            db: import("mongoose").Connection;
            errors?: import("mongoose").Error.ValidationError;
            isNew: boolean;
            schema: import("mongoose").Schema;
            __v: number;
        };
    }>;
    updateProfile(userId: string, dto: UpdateProfileDto): Promise<{
        success: boolean;
        data: {
            name: string;
            email: string;
            role: string;
            avatar: string;
            wishlist: import("mongoose").Types.ObjectId[];
            addresses: import("../../database/schemas/user.schema").Address[];
            isEmailVerified: boolean;
            otp: string;
            otpExpiry: Date;
            _id: import("mongoose").Types.ObjectId;
            $locals: Record<string, unknown>;
            $op: "save" | "validate" | "remove" | null;
            $where: Record<string, unknown>;
            baseModelName?: string;
            collection: import("mongoose").Collection;
            db: import("mongoose").Connection;
            errors?: import("mongoose").Error.ValidationError;
            isNew: boolean;
            schema: import("mongoose").Schema;
            __v: number;
        };
    }>;
    addToWishlist(userId: string, productId: string): Promise<{
        success: boolean;
        data: import("mongoose").Types.ObjectId[];
    }>;
    removeFromWishlist(userId: string, productId: string): Promise<{
        success: boolean;
        data: import("mongoose").Types.ObjectId[];
    }>;
    getWishlist(userId: string): Promise<{
        success: boolean;
        data: import("mongoose").Types.ObjectId[];
    }>;
    addAddress(userId: string, dto: AddressDto): Promise<{
        success: boolean;
        data: import("../../database/schemas/user.schema").Address[];
    }>;
    updateAddress(userId: string, addressId: string, dto: AddressDto): Promise<{
        success: boolean;
        data: import("../../database/schemas/user.schema").Address[];
    }>;
    deleteAddress(userId: string, addressId: string): Promise<{
        success: boolean;
        data: import("../../database/schemas/user.schema").Address[];
    }>;
}
