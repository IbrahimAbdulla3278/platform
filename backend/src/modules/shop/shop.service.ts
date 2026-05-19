import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Shop, ShopDocument } from '../../database/schemas/shop.schema';
import { CreateShopDto } from './dto/create-shop.dto';

@Injectable()
export class ShopService {
  constructor(
    @InjectModel(Shop.name) private shopModel: Model<ShopDocument>,
  ) {}

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async createShop(ownerId: string, dto: CreateShopDto) {
    const slug = this.generateSlug(dto.shopName);

    const existing = await this.shopModel.findOne({ slug }).exec();
    if (existing) {
      throw new BadRequestException('Shop with this name already exists');
    }

    const address: any = {};
    if (dto.street) address.street = dto.street;
    if (dto.city) address.city = dto.city;
    if (dto.state) address.state = dto.state;
    if (dto.zip) address.zip = dto.zip;
    if (dto.country) address.country = dto.country;

    const shop = await this.shopModel.create({
      ownerId,
      shopName: dto.shopName,
      slug,
      description: dto.description,
      category: dto.category,
      address: Object.keys(address).length > 0 ? address : undefined,
      contactEmail: dto.contactEmail,
      contactPhone: dto.contactPhone,
    });

    return shop;
  }

  async getShops() {
    return this.shopModel.find({ isActive: true }).populate('ownerId', 'name email').exec();
  }

  async getShopBySlug(slug: string) {
    const shop = await this.shopModel
      .findOne({ slug, isActive: true })
      .populate('ownerId', 'name email')
      .exec();
    if (!shop) throw new NotFoundException('Shop not found');
    return shop;
  }

  async getMyShop(ownerId: string) {
    const shop = await this.shopModel
      .findOne({ ownerId })
      .exec();
    if (!shop) throw new NotFoundException('No shop found for this user');
    return shop;
  }

  async updateShop(shopId: string, dto: Partial<CreateShopDto>) {
    const updateData: any = { ...dto };
    if (dto.shopName) {
      updateData.slug = this.generateSlug(dto.shopName);
    }

    const address: any = {};
    if (dto.street) address.street = dto.street;
    if (dto.city) address.city = dto.city;
    if (dto.state) address.state = dto.state;
    if (dto.zip) address.zip = dto.zip;
    if (dto.country) address.country = dto.country;
    if (Object.keys(address).length > 0) {
      updateData.address = address;
    }

    delete updateData.street;
    delete updateData.city;
    delete updateData.state;
    delete updateData.zip;
    delete updateData.country;

    const shop = await this.shopModel
      .findByIdAndUpdate(shopId, { $set: updateData }, { new: true })
      .exec();
    if (!shop) throw new NotFoundException('Shop not found');
    return shop;
  }

  async getTopRatedShops(limit = 10) {
    return this.shopModel
      .find({ isActive: true })
      .sort({ rating: -1 })
      .limit(limit)
      .exec();
  }

  async getNewShops(limit = 10) {
    return this.shopModel
      .find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();
  }

  async uploadLogo(shopId: string, fileUrl: string) {
    const shop = await this.shopModel
      .findByIdAndUpdate(shopId, { $set: { logo: fileUrl } }, { new: true })
      .exec();
    if (!shop) throw new NotFoundException('Shop not found');
    return shop;
  }

  async uploadBanner(shopId: string, fileUrl: string) {
    const shop = await this.shopModel
      .findByIdAndUpdate(shopId, { $set: { banner: fileUrl } }, { new: true })
      .exec();
    if (!shop) throw new NotFoundException('Shop not found');
    return shop;
  }
}
