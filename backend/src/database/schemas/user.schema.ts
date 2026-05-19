import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

export class Address {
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

  @Prop()
  phone: string;

  @Prop()
  label: string;
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ enum: ['customer', 'shop_admin', 'super_admin'], default: 'customer' })
  role: string;

  @Prop()
  avatar: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Product' }] })
  wishlist: Types.ObjectId[];

  @Prop({ type: [Address] })
  addresses: Address[];

  @Prop({ select: false })
  refreshToken: string;

  @Prop({ default: false })
  isEmailVerified: boolean;

  @Prop()
  otp: string;

  @Prop()
  otpExpiry: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
