import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Controller('categories')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('super_admin')
  async createCategory(@Body() dto: CreateCategoryDto) {
    const data = await this.categoryService.createCategory(dto);
    return { success: true, data };
  }

  @Get()
  async getCategories() {
    const data = await this.categoryService.getCategories();
    return { success: true, data };
  }
}
