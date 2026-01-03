import cron from 'node-cron'
import Logger from '@adonisjs/core/services/logger'
import BalanceUpdateService from './balance_update_service.js'

export default class CronService {
  private tasks: cron.ScheduledTask[] = []
  private balanceUpdateService: BalanceUpdateService

  constructor() {
    this.balanceUpdateService = new BalanceUpdateService()
  }

  start() {
    Logger.info('🕐 Starting cron jobs...')

    // Update balances every 24 hours at midnight
    this.tasks.push(
      cron.schedule('0 0 * * *', async () => {
        await this.balanceUpdateService.updateAllPlanBalances()
      })
    )

    Logger.info(`✅ Started ${this.tasks.length} cron jobs`)
  }

  stop() {
    Logger.info('⏹️ Stopping cron jobs...')
    this.tasks.forEach((task) => task.stop())
    this.tasks = []
  }
}


// testing

// import cron from 'node-cron'
// import Logger from '@adonisjs/core/services/logger'
// import BalanceUpdateService from './balance_update_service.js'

// export default class CronService {
//   private tasks: cron.ScheduledTask[] = []
//   private balanceUpdateService: BalanceUpdateService

//   constructor() {
//     this.balanceUpdateService = new BalanceUpdateService()
//   }

//   start() {
//     Logger.info('🕐 Starting cron jobs...')

//     // Update balances every 24 hours at midnight
//     this.tasks.push(
//       cron.schedule('* * * * *', async () => {
//         await this.balanceUpdateService.updateAllPlanBalances()
//       })
//     )

//     Logger.info(`✅ Started ${this.tasks.length} cron jobs`)
//   }

//   stop() {
//     Logger.info('⏹️ Stopping cron jobs...')
//     this.tasks.forEach((task) => task.stop())
//     this.tasks = []
//   }
// }