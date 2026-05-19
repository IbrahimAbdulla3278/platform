import { UploadService } from './upload.service';
export declare class UploadController {
    private uploadService;
    constructor(uploadService: UploadService);
    uploadImage(file: Express.Multer.File, folder?: string): Promise<{
        success: boolean;
        data: {
            url: string;
        };
    }>;
    uploadImages(files: Express.Multer.File[], folder?: string): Promise<{
        success: boolean;
        data: {
            urls: string[];
        };
    }>;
}
