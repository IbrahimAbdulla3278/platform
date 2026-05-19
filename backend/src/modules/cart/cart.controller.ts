import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private cartService: CartService) {}

  @Get()
  async getCart(@CurrentUser('id') userId: string) {
    const data = await this.cartService.getCart(userId);
    return { success: true, data };
  }

  @Post()
  async addToCart(
    @CurrentUser('id') userId: string,
    @Body() dto: AddToCartDto,
  ) {
    const data = await this.cartService.addToCart(
      userId,
      dto.productId,
      dto.quantity,
    );
    return { success: true, data };
  }

  @Patch(':productId')
  async updateCartItem(
    @CurrentUser('id') userId: string,
    @Param('productId') productId: string,
    @Body('quantity') quantity: number,
  ) {
    const data = await this.cartService.updateCartItem(
      userId,
      productId,
      quantity,
    );
    return { success: true, data };
  }

  @Delete(':productId')
  async removeFromCart(
    @CurrentUser('id') userId: string,
    @Param('productId') productId: string,
  ) {
    const data = await this.cartService.removeFromCart(userId, productId);
    return { success: true, data };
  }
}
