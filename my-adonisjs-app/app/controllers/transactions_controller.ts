import type { HttpContext } from '@adonisjs/core/http'

import Deposit from "#models/deposit"
import Withdrawal from '#models/withdrawal'
import Balance from '#models/balance'
// import mail from '@adonisjs/mail/services/main'
// import User from '#models/user'
// import env from '#start/env'

export default class TransactionsController {


    async createDeposit({ request, response, auth }: HttpContext) {
         const isAuthenticated = await auth.check()
         if(!isAuthenticated || !auth.user){
            return response.status(401).json({
                message: 'Unauthorized',
            })
        }
        const user = auth.user
        const {  amount, currency, plan } = request.all()
        
        try {
        // Validate input data
                if (!user || !user.id || !amount || !currency || !plan) {
                    return response.status(400).json({
                    message: 'Missing required fields',
                    })
                }
            
                // Create a new deposit record
                const userId = user.id
                const deposit = await Deposit.create({
                    userId,
                    amount,
                    currency,
                    plan,
                    status: 'pending', // Initial status
                })
    
        return response.status(201).json({
            message: 'Deposit created successfully',
            deposit,
        })
        } catch (error) {
        return response.status(500).json({
            message: 'Failed to create deposit',
            errors: error.message,
        })
        }
    }

    async withdrawRequest({ request, response, auth }: HttpContext) {

        const isAuthenticated = await auth.check()
         if(!isAuthenticated || !auth.user){
            return response.status(401).json({
                message: 'Unauthorized',
            })
        }
         const user = auth.user
        const { amount, currency, address } = request.all()
        const intAmount = Number(amount)
        console.log(amount)
    
        try {
            // Validate input data
            if (!user.id || !amount || !currency) {
                return response.status(400).json({
                    message: 'Missing required fields',
                })
            }
            
            const userBalance = await Balance.query().where('userId', user.id).first()
            console.log(userBalance)
            
            if (!userBalance || userBalance.amount < intAmount) {
                return response.status(400).json({
                    message: 'Insufficient balance for withdrawal',
                })
            }
            // Create a new withdrawal request record
            const withdrawalRequest = await Withdrawal.create({
                userId: user.id,
                amount : intAmount,
                currency,
                address,
                status: 'pending', // Initial status
            })
            // const userEmail = await User.query().where('id', user.id).firstOrFail()
    
            //  await mail.send((message) => {
            //         message
            //             .to(userEmail.email)
            //             .from(env.get('SMTP_USERNAME'))
            //             .subject('Password Reset Token')
            //             .htmlView('resetpassword', {
            //                 amount: withdrawalRequest.amount,
            //                 currency: withdrawalRequest.currency,
            //                 address: withdrawalRequest.address,
            //             })
            //     })

            return response.status(201).json({
                message: 'Withdrawal request created successfully',
                withdrawalRequest,
            })
        } catch (error) {
            console.log(error)
            return response.status(500).json({
                message: 'Failed to create withdrawal request',
                errors: error.message,
            })
        }
    }

    // get all withdrawal requests
    async getAllWithdrawal({ response, auth}: HttpContext){
        const isAuthenticated = await auth.check()
        console.log(isAuthenticated)
         if(!isAuthenticated || !auth.user){
            return response.status(401).json({
                message: 'Unauthorized',
            })
        }
         const user = auth.user
        try{
            const allwithdrawal = await Withdrawal.query().where('userId', user.id)
            return response.json({
                allwithdrawal
            })
        }catch(e){
            return response.status(501).json({e})
        }
    }

    // get all deposits
    async getAllDeposits({ response, auth}: HttpContext){
        const isAuthenticated = await auth.check()

         if(isAuthenticated && auth.user){
            const userInstance = auth.user
       
        // const {userId} = request.all()
        try{
            const alldeposits = await Deposit.query().where('userId', userInstance.id)
            return response.json({
                alldeposits
            })
        }catch(e){
            return response.status(501).json({e})
        }
    }else{
        return response.status(404).json({
            messages: "Unauthorized Request"
        })
    }
}
}