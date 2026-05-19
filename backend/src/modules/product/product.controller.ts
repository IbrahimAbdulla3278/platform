import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductDto } from './dto/query-product.dto';

@Controller('products')
export class ProductController {
  constructor(private productService: ProductService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shop_admin')
  async createProduct(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateProductDto,
  ) {
    const data = await this.productService.createProduct(userId, dto);
    return { success: true, data };
  }

  @Get()
  async getProducts(@Query() query: QueryProductDto) {
    const data = await this.productService.getProducts(query);
    return { success: true, data };
  }

  @Get('trending')
  async getTrending(@Query('limit') limit?: string) {
    const data = await this.productService.getTrendingProducts(
      limit ? parseInt(limit, 10) : 10,
    );
    return { success: true, data };
  }

  @Get('search')
  async searchProducts(@Query('q') q: string) {
    const data = await this.productService.searchProducts(q);
    return { success: true, data };
  }

  @Get('category/:category')
  async getByCategory(
    @Param('category') category: string,
    @Query('limit') limit?: string,
  ) {
    const data = await this.productService.getProductsByCategory(
      category,
      limit ? parseInt(limit, 10) : 20,
    );
    return { success: true, data };
  }

  @Get(':id')
  async getProduct(@Param('id') id: string) {
    const data = await this.productService.getProduct(id);
    return { success: true, data };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shop_admin')
  async updateProduct(
    @Param('id') id: string,
    @Body() dto: Partial<CreateProductDto>,
  ) {
    const data = await this.productService.updateProduct(id, dto);
    return { success: true, data };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shop_admin')
  async deleteProduct(@Param('id') id: string) {
    const data = await this.productService.deleteProduct(id);
    return { success: true, data };
  }
}
