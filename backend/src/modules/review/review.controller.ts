import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('reviews')
export class ReviewController {
  constructor(private reviewService: ReviewService) {}

  @Post(':productId')
  @UseGuards(JwtAuthGuard)
  async createReview(
    @CurrentUser('id') userId: string,
    @Param('productId') productId: string,
    @Body() dto: CreateReviewDto,
  ) {
    const data = await this.reviewService.createReview(userId, productId, dto);
    return { success: true, data };
  }

  @Get('product/:productId')
  async getProductReviews(@Param('productId') productId: string) {
    const data = await this.reviewService.getProductReviews(productId);
    return { success: true, data };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteReview(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
  ) {
    const data = await this.reviewService.deleteReview(id, userId);
    return { success: true, data };
  }
}
