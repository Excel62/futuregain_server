import { v2 as cloudinary } from 'cloudinary'
import env from '#start/env'

// Configure Cloudinary
cloudinary.config({
  cloud_name: env.get('CLOUDINARY_CLOUD_NAME'),
  api_key: env.get('CLOUDINARY_API_KEY'),
  api_secret: env.get('CLOUDINARY_API_SECRET'),
})

export default class CloudinaryService {
  /**
   * Upload image to Cloudinary
   * @param filePath - File path on server
   * @param folder - Cloudinary folder name (optional)
   * @returns Upload result with URL
   */
  async uploadImage(filePath: string, folder: string = 'kryptex') {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: folder,
        resource_type: 'auto',
        transformation: [
          { width: 1000, height: 1000, crop: 'limit' }, // Limit max size
          { quality: 'auto' }, // Auto quality
          { fetch_format: 'auto' }, // Auto format (WebP when supported)
        ],
      })

      return {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      }
    } catch (error) {
      console.error('Cloudinary upload error:', error)
      throw new Error('Failed to upload image to Cloudinary')
    }
  }

  /**
   * Upload multiple images
   * @param filePaths - Array of file paths
   * @param folder - Cloudinary folder name
   */
  async uploadMultipleImages(filePaths: string[], folder: string = 'kryptex') {
    const uploadPromises = filePaths.map((filePath) => this.uploadImage(filePath, folder))
    return await Promise.all(uploadPromises)
  }

  /**
   * Delete image from Cloudinary
   * @param publicId - Cloudinary public ID
   */
  async deleteImage(publicId: string) {
    try {
      const result = await cloudinary.uploader.destroy(publicId)
      return result
    } catch (error) {
      console.error('Cloudinary delete error:', error)
      throw new Error('Failed to delete image from Cloudinary')
    }
  }

  /**
   * Delete multiple images
   * @param publicIds - Array of Cloudinary public IDs
   */
  async deleteMultipleImages(publicIds: string[]) {
    try {
      const result = await cloudinary.api.delete_resources(publicIds)
      return result
    } catch (error) {
      console.error('Cloudinary delete multiple error:', error)
      throw new Error('Failed to delete images from Cloudinary')
    }
  }

  /**
   * Get optimized image URL with transformations
   * @param publicId - Cloudinary public ID
   * @param options - Transformation options
   */
  getOptimizedUrl(
    publicId: string,
    options: {
      width?: number
      height?: number
      crop?: string
      quality?: string | number
    } = {}
  ): string {
    return cloudinary.url(publicId, {
      transformation: [
        {
          width: options.width,
          height: options.height,
          crop: options.crop || 'fill',
          quality: options.quality || 'auto',
          fetch_format: 'auto',
        },
      ],
    })
  }

  /**
   * Upload from base64 string (useful for direct browser uploads)
   * @param base64String - Base64 encoded image
   * @param folder - Cloudinary folder name
   */
  async uploadBase64(base64String: string, folder: string = 'kryptex') {
    try {
      const result = await cloudinary.uploader.upload(base64String, {
        folder: folder,
        resource_type: 'auto',
      })

      return {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      }
    } catch (error) {
      console.error('Cloudinary base64 upload error:', error)
      throw new Error('Failed to upload base64 image to Cloudinary')
    }
  }

  /**
   * Upload video to Cloudinary
   * @param filePath - Video file path
   * @param folder - Cloudinary folder name
   */
  async uploadVideo(filePath: string, folder: string = 'kryptex/videos') {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: folder,
        resource_type: 'video',
        chunk_size: 6000000, // 6MB chunks for large videos
      })

      return {
        url: result.secure_url,
        publicId: result.public_id,
        duration: result.duration,
        format: result.format,
      }
    } catch (error) {
      console.error('Cloudinary video upload error:', error)
      throw new Error('Failed to upload video to Cloudinary')
    }
  }

  /**
   * Upload PDF or document
   * @param filePath - Document file path
   * @param folder - Cloudinary folder name
   */
  async uploadDocument(filePath: string, folder: string = 'kryptex/documents') {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: folder,
        resource_type: 'raw', // For non-image/video files
      })

      return {
        url: result.secure_url,
        publicId: result.public_id,
        format: result.format,
        bytes: result.bytes,
      }
    } catch (error) {
      console.error('Cloudinary document upload error:', error)
      throw new Error('Failed to upload document to Cloudinary')
    }
  }
}