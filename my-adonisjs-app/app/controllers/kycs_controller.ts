import type { HttpContext } from '@adonisjs/core/http'
import CloudinaryService from '#services/cloudinary_service'
import Kyc from '#models/kyc'
import app from '@adonisjs/core/services/app'
import { cuid } from '@adonisjs/core/helpers'
import { DateTime } from 'luxon'

export default class KycsController {
  private cloudinaryService = new CloudinaryService()

  async submit({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.authenticate()
      
      // Check authentication
      if (!user) {
        return response.status(401).json({
          success: false,
          message: 'Unauthorized - Please login first',
        })
      }

      // Check if user already has pending/approved KYC
      const existingKyc = await Kyc.query()
        .where('user_id', user.id)
        .whereIn('status', ['pending', 'approved'])
        .first()

      if (existingKyc) {
        return response.status(400).json({
          success: false,
          message: 'You already have a KYC submission',
          data: existingKyc,
        })
      }

      // Get uploaded documents
      const idFront = request.file('id_front', {
        size: '5mb',
        extnames: ['jpg', 'jpeg', 'png', 'pdf'],
      })

      const idBack = request.file('id_back', {
        size: '5mb',
        extnames: ['jpg', 'jpeg', 'png', 'pdf'],
      })

      const selfie = request.file('selfie', {
        size: '5mb',
        extnames: ['jpg', 'jpeg', 'png'],
      })

      // Validate files exist
      if (!idFront || !idBack || !selfie) {
        return response.status(400).json({
          success: false,
          message: 'All documents are required (id_front, id_back, selfie)',
        })
      }

      // Validate files
      if (!idFront.isValid || !idBack.isValid || !selfie.isValid) {
        return response.status(400).json({
          success: false,
          message: 'Invalid file format or size',
          errors: [
            ...idFront.errors,
            ...idBack.errors,
            ...selfie.errors,
          ],
        })
      }

      // Move files to tmp directory
      const tmpPath = app.tmpPath('uploads')
      const idFrontName = `${cuid()}.${idFront.extname}`
      const idBackName = `${cuid()}.${idBack.extname}`
      const selfieName = `${cuid()}.${selfie.extname}`

      await idFront.move(tmpPath, { name: idFrontName })
      await idBack.move(tmpPath, { name: idBackName })
      await selfie.move(tmpPath, { name: selfieName })

      // Upload to Cloudinary
      const [idFrontResult, idBackResult, selfieResult] = await Promise.all([
        this.cloudinaryService.uploadImage(
          `${tmpPath}/${idFrontName}`,
          `kryptex/kyc/${user.id}`
        ),
        this.cloudinaryService.uploadImage(
          `${tmpPath}/${idBackName}`,
          `kryptex/kyc/${user.id}`
        ),
        this.cloudinaryService.uploadImage(
          `${tmpPath}/${selfieName}`,
          `kryptex/kyc/${user.id}`
        ),
      ])

      // Save to database
      const kyc = await Kyc.create({
        userId: user.id,
        idFrontUrl: idFrontResult.url,
        idFrontPublicId: idFrontResult.publicId,
        idBackUrl: idBackResult.url,
        idBackPublicId: idBackResult.publicId,
        selfieUrl: selfieResult.url,
        selfiePublicId: selfieResult.publicId,
        status: 'pending',
        submittedAt: DateTime.now(),
      })

      return response.status(200).json({
        success: true,
        message: 'KYC documents submitted successfully',
        data: {
          id: kyc.id,
          status: kyc.status,
          submittedAt: kyc.submittedAt,
        },
      })
    } catch (error) {
      console.error('KYC submission error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to submit KYC documents',
        error: error.message,
      })
    }
  }

  async status({ auth, response }: HttpContext) {
    try {
     const user = await auth.authenticate()
      
      if (!user) {
        return response.status(401).json({
          success: false,
          message: 'Unauthorized',
        })
      }
      
      const kyc = await Kyc.query().where('user_id', user.id).first()

      if (!kyc) {
        return response.status(404).json({
          success: false,
          message: 'No KYC submission found',
        })
      }

      return response.status(200).json({
        success: true,
        message: 'KYC status retrieved',
        data: kyc,
      })
    } catch (error) {
      console.error('KYC status error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to retrieve KYC status',
        error: error.message,
      })
    }
  }

  /**
   * Get all KYC requests (Admin only)
   */
  async getAllKyc({  response }: HttpContext) {
    try {
      // const user = await auth.authenticate()

      // if (!user) {
      //   return response.status(401).json({
      //     success: false,
      //     message: 'Unauthorized',
      //   })
      // }

      // Check if user is admin (add isAdmin field to your User model)
      // if (!user.isAdmin) {
      //   return response.status(403).json({
      //     success: false,
      //     message: 'Access denied. Admin only.',
      //   })
      // }

      // Fetch all KYC records with user information
      const kycs = await Kyc.query()
        .preload('user', (query) => {
          query.select('id', 'full_name', 'email')
        })
        .orderBy('created_at', 'desc')

      // Format response
      const formattedKycs = kycs.map((kyc) => ({
        id: kyc.id,
        userId: kyc.userId,
        userName: kyc.user?.fullName || 'N/A',
        userEmail: kyc.user?.email || 'N/A',
        idFrontUrl: kyc.idFrontUrl,
        idFrontPublicId: kyc.idFrontPublicId,
        idBackUrl: kyc.idBackUrl,
        idBackPublicId: kyc.idBackPublicId,
        selfieUrl: kyc.selfieUrl,
        selfiePublicId: kyc.selfiePublicId,
        status: kyc.status,
        rejectionReason: kyc.rejectionReason,
        submittedAt: kyc.submittedAt?.toISO() || null,
        reviewedAt: kyc.reviewedAt?.toISO() || null,
        createdAt: kyc.createdAt.toISO(),
        updatedAt: kyc.updatedAt.toISO(),
      }))

      return response.status(200).json({
        success: true,
        message: 'KYC requests retrieved successfully',
        kyc: formattedKycs,
        total: formattedKycs.length,
      })
    } catch (error) {
      console.error('Get all KYC error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to retrieve KYC requests',
        error: error.message,
      })
    }
  }

  /**
   * Approve KYC
   */
  async approve({  params, response }: HttpContext) {
    try {
      // const user = await auth.authenticate()

      // if (!user) {
      //   return response.status(401).json({
      //     success: false,
      //     message: 'Unauthorized',
      //   })
      // }

      // Check if user is admin
      // if (!user.isAdmin) {
      //   return response.status(403).json({
      //     success: false,
      //     message: 'Access denied. Admin only.',
      //   })
      // }

      const kyc = await Kyc.find(params.id)

      if (!kyc) {
        return response.status(404).json({
          success: false,
          message: 'KYC request not found',
        })
      }

      if (kyc.status !== 'pending') {
        return response.status(400).json({
          success: false,
          message: `KYC is already ${kyc.status}`,
        })
      }

      kyc.status = 'approved'
      kyc.reviewedAt = DateTime.now()
      kyc.rejectionReason = null
      await kyc.save()

      return response.status(200).json({
        success: true,
        message: 'KYC approved successfully',
        data: kyc,
      })
    } catch (error) {
      console.error('Approve KYC error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to approve KYC',
        error: error.message,
      })
    }
  }

  /**
   * Decline KYC
   */
  async decline({ params, request, response }: HttpContext) {
    try {
    // const user = await auth.authenticate()

    //   if (!user) {
    //     return response.status(401).json({
    //       success: false,
    //       message: 'Unauthorized',
    //     })
    //   }

      // Check if user is admin
      // if (!user.isAdmin) {
      //   return response.status(403).json({
      //     success: false,
      //     message: 'Access denied. Admin only.',
      //   })
      // }

      const { rejectionReason } = request.only(['rejectionReason'])

      const kyc = await Kyc.find(params.id)

      if (!kyc) {
        return response.status(404).json({
          success: false,
          message: 'KYC request not found',
        })
      }

      if (kyc.status !== 'pending') {
        return response.status(400).json({
          success: false,
          message: `KYC is already ${kyc.status}`,
        })
      }

      kyc.status = 'rejected'
      kyc.reviewedAt = DateTime.now()
      kyc.rejectionReason = rejectionReason || 'No reason provided'
      await kyc.save()

      return response.status(200).json({
        success: true,
        message: 'KYC declined successfully',
        data: kyc,
      })
    } catch (error) {
      console.error('Decline KYC error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to decline KYC',
        error: error.message,
      })
    }
  }
}