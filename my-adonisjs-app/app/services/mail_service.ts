import mail from '@adonisjs/mail/services/main'
// import env from '#start/env'

export default class MailService {
  /**
   * Send welcome email
   */
  async sendWelcomeEmail(userEmail: string, userName: string) {
    try {
      await mail.send((message) => {
        message
          .to(userEmail)
          .subject('Welcome to FutureGain!')
          .htmlView('welcome', {
            userName: userName,
            appUrl: 'https://futuregain.net',
          })
      })
      
      console.log(`Welcome email sent to ${userEmail}`)
    } catch (error) {
      console.error('Failed to send welcome email:', error)
      throw error
    }
  }

  /**
   * Send KYC approval email
   */
  async sendKycApprovedEmail(userEmail: string, userName: string) {
    try {
      await mail.send((message) => {
        message
          .to(userEmail)
          .subject('KYC Verification Approved!')
          .htmlView('emails/kyc_approved', {
            userName: userName,
          })
      })
      
      console.log(`KYC approval email sent to ${userEmail}`)
    } catch (error) {
      console.error('Failed to send KYC approval email:', error)
      throw error
    }
  }

  /**
   * Send KYC rejection email
   */
  async sendKycRejectedEmail(
    userEmail: string,
    userName: string,
    reason: string
  ) {
    try {
      await mail.send((message) => {
        message
          .to(userEmail)
          .subject('KYC Verification - Action Required')
          .html(`
            <h2>Hello ${userName},</h2>
            <p>Unfortunately, your KYC verification was not approved.</p>
            <p><strong>Reason:</strong> ${reason}</p>
            <p>Please resubmit your documents with the correct information.</p>
            <p>Best regards,<br>The Crypto Global Trade Team</p>
          `)
      })
      
      console.log(`KYC rejection email sent to ${userEmail}`)
    } catch (error) {
      console.error('Failed to send KYC rejection email:', error)
      throw error
    }
  }

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(userEmail: string, resetToken: string) {
    try {
      const resetUrl = `https://cryptoglobtrade.com/reset-password?token=${resetToken}`
      
      await mail.send((message) => {
        message
          .to(userEmail)
          .subject('Password Reset Request')
          .html(`
            <h2>Password Reset Request</h2>
            <p>You requested to reset your password. Click the link below to proceed:</p>
            <p><a href="${resetUrl}" style="background: #fbbf24; color: #000; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a></p>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request this, please ignore this email.</p>
            <p>Best regards,<br>The Crypto Global Trade Team</p>
          `)
      })
      
      console.log(`Password reset email sent to ${userEmail}`)
    } catch (error) {
      console.error('Failed to send password reset email:', error)
      throw error
    }
  }

  /**
   * Send verification email
   */
  async sendVerificationEmail(userEmail: string, verificationToken: string) {
    try {
      const verificationUrl = `https://cryptoglobtrade.com/verify-email?token=${verificationToken}`
      
      await mail.send((message) => {
        message
          .to(userEmail)
          .subject('Verify Your Email Address')
          .html(`
            <h2>Email Verification</h2>
            <p>Please verify your email address by clicking the link below:</p>
            <p><a href="${verificationUrl}" style="background: #fbbf24; color: #000; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a></p>
            <p>This link will expire in 24 hours.</p>
            <p>Best regards,<br>The Crypto Global Trade Team</p>
          `)
      })
      
      console.log(`Verification email sent to ${userEmail}`)
    } catch (error) {
      console.error('Failed to send verification email:', error)
      throw error
    }
  }
}