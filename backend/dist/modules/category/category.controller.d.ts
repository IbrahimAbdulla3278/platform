import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoryController {
    private categoryService;
    constructor(categoryService: CategoryService);
    createCategory(dto: CreateCategoryDto): Promise<{
        success: boolean;
        data: import("mongoose").Document<unknown, {}, import("../../database/schemas/category.schema").CategoryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/category.schema").Category & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    getCategories(): Promise<{
        success: boolean;
        data: (import("mongoose").Document<unknown, {}, import("../../database/schemas/category.schema").CategoryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schemas/category.schema").Category & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
}
