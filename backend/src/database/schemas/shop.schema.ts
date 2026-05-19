import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ShopDocument = Shop & Document;

export class ShopAddress {
  @Prop({ required: true })
  street: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  state: string;

  @Prop({ required: true })
  zip: string;

  @Prop({ required: true })
  country: string;
}

@Schema({ timestamps: true })
export class Shop {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  ownerId: Types.ObjectId;

  @Prop({ required: true, unique: true })
  shopName: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  description: string;

  @Prop()
  logo: string;

  @Prop()
  banner: string;

  @Prop()
  category: string;

  @Prop({ default: 0 })
  rating: number;

  @Prop({ default: 0 })
  totalReviews: number;

  @Prop({ default: 0 })
  totalProducts: number;

  @Prop({ default: 0 })
  totalOrders: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: true })
  isOpen: boolean;

  @Prop({ default: true })
  deliveryAvailable: boolean;

  @Prop({ default: 0 })
  deliveryFee: number;

  @Prop({ type: ShopAddress })
  address: ShopAddress;

  @Prop()
  contactEmail: string;

  @Prop()
  contactPhone: string;
}

export const ShopSchema = SchemaFactory.createForClass(Shop);
