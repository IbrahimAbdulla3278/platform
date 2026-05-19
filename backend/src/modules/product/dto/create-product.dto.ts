import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  Min,
  MinLength,
} from 'class-validator';

export class VariantDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsNumber()
  stock: number;
}

export class CreateProductDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  discountPrice?: number;

  @IsString()
  category: string;

  @IsNumber()
  @Min(0)
  stock: number;

  @IsOptional()
  @IsArray()
  variants?: VariantDto[];

  @IsOptional()
  @IsArray()
  tags?: string[];
}
