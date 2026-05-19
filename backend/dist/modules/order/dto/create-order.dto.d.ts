declare class OrderItemDto {
    productId: string;
    quantity: number;
}
declare class AddressDto {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    phone?: string;
    label?: string;
}
export declare class CreateOrderDto {
    items: OrderItemDto[];
    shippingAddress: AddressDto;
    paymentMethod: 'cod' | 'razorpay';
    notes?: string;
}
export {};
