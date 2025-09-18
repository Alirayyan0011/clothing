import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
  public_id: string;
  url: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export interface UploadOptions {
  folder?: string;
  width?: number;
  height?: number;
  crop?: string;
  quality?: string | number;
  format?: string;
  transformation?: any[];
  eager?: any[];
  tags?: string[];
}

export const uploadImage = async (
  file: string,
  options: UploadOptions = {}
): Promise<UploadResult> => {
  try {
    const {
      folder = 'clothing-store',
      width,
      height,
      crop = 'fill',
      quality = 'auto',
      format,
      transformation,
      eager,
      tags
    } = options;

    const uploadOptions: any = {
      folder,
      resource_type: 'auto',
      quality,
    };

    if (width || height) {
      uploadOptions.width = width;
      uploadOptions.height = height;
      uploadOptions.crop = crop;
    }

    if (format) {
      uploadOptions.format = format;
    }

    if (transformation) {
      uploadOptions.transformation = transformation;
    }

    if (eager) {
      uploadOptions.eager = eager;
    }

    if (tags) {
      uploadOptions.tags = tags;
    }

    const result = await cloudinary.uploader.upload(file, uploadOptions);

    return {
      public_id: result.public_id,
      url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error('Failed to upload image');
  }
};

export const deleteImage = async (publicId: string) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw new Error('Failed to delete image');
  }
};

export const deleteMultipleImages = async (publicIds: string[]) => {
  try {
    const result = await cloudinary.api.delete_resources(publicIds);
    return result;
  } catch (error) {
    console.error('Cloudinary bulk delete error:', error);
    throw new Error('Failed to delete images');
  }
};

export const uploadMultipleImages = async (
  files: string[],
  options: UploadOptions = {}
): Promise<UploadResult[]> => {
  try {
    const uploadPromises = files.map(file => uploadImage(file, options));
    const results = await Promise.all(uploadPromises);
    return results;
  } catch (error) {
    console.error('Cloudinary multiple upload error:', error);
    throw new Error('Failed to upload images');
  }
};

export const getImageUrl = (
  publicId: string,
  transformations?: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string | number;
    format?: string;
    gravity?: string;
    background?: string;
  }
): string => {
  if (!transformations) {
    return cloudinary.url(publicId);
  }

  return cloudinary.url(publicId, transformations);
};

export const getOptimizedImageUrl = (
  publicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: string;
  } = {}
): string => {
  const { width = 800, height = 800, crop = 'fill' } = options;

  return cloudinary.url(publicId, {
    width,
    height,
    crop,
    quality: 'auto',
    format: 'auto',
  });
};

export const getThumbnailUrl = (publicId: string, size: number = 150): string => {
  return cloudinary.url(publicId, {
    width: size,
    height: size,
    crop: 'fill',
    quality: 'auto',
    format: 'auto',
  });
};

export const getImageInfo = async (publicId: string) => {
  try {
    const result = await cloudinary.api.resource(publicId);
    return {
      public_id: result.public_id,
      url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
      created_at: result.created_at,
      tags: result.tags,
    };
  } catch (error) {
    console.error('Cloudinary get info error:', error);
    throw new Error('Failed to get image info');
  }
};

export const listImagesByFolder = async (folder: string, maxResults: number = 100) => {
  try {
    const result = await cloudinary.search
      .expression(`folder:${folder}`)
      .max_results(maxResults)
      .execute();

    return result.resources.map((resource: any) => ({
      public_id: resource.public_id,
      url: resource.secure_url,
      width: resource.width,
      height: resource.height,
      format: resource.format,
      bytes: resource.bytes,
      created_at: resource.created_at,
    }));
  } catch (error) {
    console.error('Cloudinary list images error:', error);
    throw new Error('Failed to list images');
  }
};

export const uploadProductImage = async (
  file: string,
  productId: string,
  isMainImage: boolean = false
): Promise<UploadResult> => {
  const tags = ['product', productId];
  if (isMainImage) tags.push('main');

  return uploadImage(file, {
    folder: `clothing-store/products/${productId}`,
    tags,
    eager: [
      { width: 800, height: 800, crop: 'fill', quality: 'auto' },
      { width: 400, height: 400, crop: 'fill', quality: 'auto' },
      { width: 150, height: 150, crop: 'fill', quality: 'auto' }
    ]
  });
};

export const uploadUserAvatar = async (
  file: string,
  userId: string
): Promise<UploadResult> => {
  return uploadImage(file, {
    folder: `clothing-store/avatars`,
    tags: ['avatar', userId],
    width: 200,
    height: 200,
    crop: 'fill',
    quality: 'auto',
    format: 'jpg'
  });
};

export const uploadCategoryImage = async (
  file: string,
  categorySlug: string
): Promise<UploadResult> => {
  return uploadImage(file, {
    folder: `clothing-store/categories`,
    tags: ['category', categorySlug],
    width: 600,
    height: 400,
    crop: 'fill',
    quality: 'auto'
  });
};

export default cloudinary;