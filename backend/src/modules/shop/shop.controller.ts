import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ShopService } from './shop.service';
import { CreateShopDto } from './dto/create-shop.dto';

@Controller('shops')
export class ShopController {
  constructor(private shopService: ShopService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createShop(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateShopDto,
  ) {
    const data = await this.shopService.createShop(userId, dto);
    return { success: true, data };
  }

  @Get()
  async getShops() {
    const data = await this.shopService.getShops();
    return { success: true, data };
  }

  @Get('top-rated')
  async getTopRated(@Query('limit') limit?: string) {
    const data = await this.shopService.getTopRatedShops(
      limit ? parseInt(limit, 10) : 10,
    );
    return { success: true, data };
  }

  @Get('new')
  async getNew(@Query('limit') limit?: string) {
    const data = await this.shopService.getNewShops(
      limit ? parseInt(limit, 10) : 10,
    );
    return { success: true, data };
  }

  @Get('my-shop')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shop_admin')
  async getMyShop(@CurrentUser('id') userId: string) {
    const data = await this.shopService.getMyShop(userId);
    return { success: true, data };
  }

  @Get(':slug')
  async getShopBySlug(@Param('slug') slug: string) {
    const data = await this.shopService.getShopBySlug(slug);
    return { success: true, data };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async updateShop(
    @Param('id') id: string,
    @Body() dto: Partial<CreateShopDto>,
  ) {
    const data = await this.shopService.updateShop(id, dto);
    return { success: true, data };
  }

  @Post(':id/logo')
  @UseGuards(JwtAuthGuard)
  async uploadLogo(
    @Param('id') id: string,
    @Body('fileUrl') fileUrl: string,
  ) {
    const data = await this.shopService.uploadLogo(id, fileUrl);
    return { success: true, data };
  }

  @Post(':id/banner')
  @UseGuards(JwtAuthGuard)
  async uploadBanner(
    @Param('id') id: string,
    @Body('fileUrl') fileUrl: string,
  ) {
    const data = await this.shopService.uploadBanner(id, fileUrl);
    return { success: true, data };
  }
}
