import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createOrder(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateOrderDto,
  ) {
    const data = await this.orderService.createOrder(userId, dto);
    return { success: true, data };
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async getOrders(@CurrentUser('id') userId: string) {
    const data = await this.orderService.getOrders(userId);
    return { success: true, data };
  }

  @Get('shop')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shop_admin')
  async getShopOrders(@CurrentUser('id') userId: string) {
    const data = await this.orderService.getShopOrders(userId);
    return { success: true, data };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getOrder(@Param('id') id: string) {
    const data = await this.orderService.getOrder(id);
    return { success: true, data };
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shop_admin')
  async updateOrderStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    const data = await this.orderService.updateOrderStatus(id, status);
    return { success: true, data };
  }

  @Post(':id/cancel')
  @UseGuards(JwtAuthGuard)
  async cancelOrder(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
  ) {
    const data = await this.orderService.cancelOrder(id);
    return { success: true, data };
  }
}
