import { Document, Types } from 'mongoose';
export type ShopDocument = Shop & Document;
export declare class ShopAddress {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
}
export declare class Shop {
    ownerId: Types.ObjectId;
    shopName: string;
    slug: string;
    description: string;
    logo: string;
    banner: string;
    category: string;
    rating: number;
    totalReviews: number;
    totalProducts: number;
    totalOrders: number;
    isActive: boolean;
    isOpen: boolean;
    deliveryAvailable: boolean;
    deliveryFee: number;
    address: ShopAddress;
    contactEmail: string;
    contactPhone: string;
}
export declare const ShopSchema: import("mongoose").Schema<Shop, import("mongoose").Model<Shop, any, any, any, any, any, Shop>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Shop, Document<unknown, {}, Shop, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    shopName?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    slug?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    logo?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    banner?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    rating?: import("mongoose").SchemaDefinitionProperty<number, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalReviews?: import("mongoose").SchemaDefinitionProperty<number, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalProducts?: import("mongoose").SchemaDefinitionProperty<number, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalOrders?: import("mongoose").SchemaDefinitionProperty<number, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isOpen?: import("mongoose").SchemaDefinitionProperty<boolean, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deliveryAvailable?: import("mongoose").SchemaDefinitionProperty<boolean, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deliveryFee?: import("mongoose").SchemaDefinitionProperty<number, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<ShopAddress, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    contactEmail?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    contactPhone?: import("mongoose").SchemaDefinitionProperty<string, Shop, Document<unknown, {}, Shop, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Shop & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Shop>;
