export declare class VariantDto {
    name: string;
    price: number;
    stock: number;
}
export declare class CreateProductDto {
    name: string;
    description?: string;
    price: number;
    discountPrice?: number;
    category: string;
    stock: number;
    variants?: VariantDto[];
    tags?: string[];
}
