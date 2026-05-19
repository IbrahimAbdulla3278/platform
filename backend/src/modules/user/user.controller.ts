import {
  Controller,
  Get,
  Patch,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserService } from './user.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { AddressDto } from './dto/address.dto';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private userService: UserService) {}

  @Get('profile')
  async getProfile(@CurrentUser('id') userId: string) {
    const data = await this.userService.getProfile(userId);
    return { success: true, data };
  }

  @Patch('profile')
  async updateProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateProfileDto,
  ) {
    const data = await this.userService.updateProfile(userId, dto);
    return { success: true, data };
  }

  @Post('wishlist/:productId')
  async addToWishlist(
    @CurrentUser('id') userId: string,
    @Param('productId') productId: string,
  ) {
    const data = await this.userService.addToWishlist(userId, productId);
    return { success: true, data };
  }

  @Delete('wishlist/:productId')
  async removeFromWishlist(
    @CurrentUser('id') userId: string,
    @Param('productId') productId: string,
  ) {
    const data = await this.userService.removeFromWishlist(userId, productId);
    return { success: true, data };
  }

  @Get('wishlist')
  async getWishlist(@CurrentUser('id') userId: string) {
    const data = await this.userService.getWishlist(userId);
    return { success: true, data };
  }

  @Post('address')
  async addAddress(
    @CurrentUser('id') userId: string,
    @Body() dto: AddressDto,
  ) {
    const data = await this.userService.addAddress(userId, dto);
    return { success: true, data };
  }

  @Patch('address/:addressId')
  async updateAddress(
    @CurrentUser('id') userId: string,
    @Param('addressId') addressId: string,
    @Body() dto: AddressDto,
  ) {
    const data = await this.userService.updateAddress(userId, addressId, dto);
    return { success: true, data };
  }

  @Delete('address/:addressId')
  async deleteAddress(
    @CurrentUser('id') userId: string,
    @Param('addressId') addressId: string,
  ) {
    const data = await this.userService.deleteAddress(userId, addressId);
    return { success: true, data };
  }
}
