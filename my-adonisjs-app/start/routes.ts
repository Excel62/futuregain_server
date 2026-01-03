/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import AdminController from '#controllers/admin_controller'
import KycsController from '#controllers/kycs_controller'
import TransactionsController from '#controllers/transactions_controller'
import UsersController from '#controllers/users_controller'
import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return {
    hello: 'Server is actively running!',
  }
})

router.post('/sign-up', [UsersController, 'signUp'])
router.post('/sign-in', [UsersController, 'signIn'])
router.post('/generate-reset-token', [UsersController, 'generate_reset_token'])
router.get('/user/getinstance', [UsersController, 'getUserInsatnce'])
router.post('/reset-password', [UsersController, 'resetPassword'])


// Transactions Related Routes

router.post('/deposit', [TransactionsController, 'createDeposit'])
router.post('/withdrawal', [TransactionsController, 'withdrawRequest'])
router.get('/user/getwithdraw', [TransactionsController, 'getAllWithdrawal'])
router.get('user/getdeposit', [TransactionsController, 'getAllDeposits'])

// Admin related routes

router.post('/admin/sign-up', [AdminController, 'signUp'])
router.post('/admin/sign-in', [AdminController, 'signIn'])
router.get('/admin/users', [AdminController, 'fetchAllUsers'])
router.delete('/admin/users/delete/:id', [AdminController, 'deleteUser'])
router.get('/admin/deposits', [AdminController, 'fetchAllDeposits'])
router.post('/admin/approve-deposit/:id', [AdminController, 'approveDeposit'])
router.post('/admin/reject-deposit/:id', [AdminController, 'rejectDeposit'])
router.post('/admin/subtract-balance', [AdminController, 'subtractUserBalance'])
router.post('/admin/add-balance', [AdminController, 'addUserBalance'])
router.get('/admin/withdrawals', [AdminController, 'fetchAllWithdrawals'])
router.post('/admin/approve-withdrawal/:id', [AdminController, 'approveWithdrawal'])
router.post('/admin/reject-withdrawal/:id', [AdminController, 'rejectWithdrawal'])
// router.get('/upgrade-amount', [AdminController, 'getUpgradeAmount'])
// router.post('/admin/upgrade-amount', [AdminController, 'updateUpgradeAmount'])
// router.post('/admin/request-amount/:id', [AdminController, 'updateRequestAmount'])
router.delete('/admin/delete-user/:id', [AdminController, 'deleteUser'])


// KYC related routes
router.group(() =>{
    router.post('/user/kyc-submit', [KycsController, 'submit'])
    router.get('/kyc/status', [KycsController, 'status'])
    router.get('/kyc/all', [KycsController, 'getAllKyc'])
    router.put('/kyc/:id/approve', [KycsController, 'approve'])
    router.put('/kyc/:id/decline', [KycsController, 'decline'])
})