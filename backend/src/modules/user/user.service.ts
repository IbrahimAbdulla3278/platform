import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from '../../database/schemas/user.schema';
import { Product, ProductDocument } from '../../database/schemas/product.schema';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { AddressDto } from './dto/address.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async getProfile(id: string) {
    const user = await this.userModel.findById(id).exec();
    if (!user) throw new NotFoundException('User not found');

    const userObj = user.toObject();
    const { password, refreshToken, ...sanitized } = userObj;
    return sanitized;
  }

  async updateProfile(id: string, dto: UpdateProfileDto) {
    const user = await this.userModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .exec();
    if (!user) throw new NotFoundException('User not found');

    const userObj = user.toObject();
    const { password, refreshToken, ...sanitized } = userObj;
    return sanitized;
  }

  async addToWishlist(userId: string, productId: string) {
    const product = await this.productModel.findById(productId).exec();
    if (!product) throw new NotFoundException('Product not found');

    const user = await this.userModel.findById(userId).exec();
    if (!user) throw new NotFoundException('User not found');

    if (user.wishlist.some((id) => id.toString() === productId)) {
      throw new BadRequestException('Product already in wishlist');
    }

    user.wishlist.push(new Types.ObjectId(productId));
    await user.save();
    return user.wishlist;
  }

  async removeFromWishlist(userId: string, productId: string) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) throw new NotFoundException('User not found');

    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== productId,
    );
    await user.save();
    return user.wishlist;
  }

  async getWishlist(userId: string) {
    const user = await this.userModel
      .findById(userId)
      .populate('wishlist')
      .exec();
    if (!user) throw new NotFoundException('User not found');
    return user.wishlist;
  }

  async addAddress(userId: string, dto: AddressDto) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) throw new NotFoundException('User not found');

    user.addresses.push(dto as any);
    await user.save();
    return user.addresses;
  }

  async updateAddress(userId: string, addressId: string, dto: AddressDto) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) throw new NotFoundException('User not found');

    const address = (user.addresses as any).id(addressId);
    if (!address) throw new NotFoundException('Address not found');

    Object.assign(address, dto);
    await user.save();
    return user.addresses;
  }

  async deleteAddress(userId: string, addressId: string) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) throw new NotFoundException('User not found');

    user.addresses = user.addresses.filter(
      (addr: any) => addr._id.toString() !== addressId,
    );
    await user.save();
    return user.addresses;
  }
}
