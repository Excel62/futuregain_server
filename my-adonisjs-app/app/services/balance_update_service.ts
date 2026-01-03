import User from '#models/user'
import Logger from '@adonisjs/core/services/logger'
import { DateTime } from 'luxon'
import Database from '@adonisjs/lucid/services/db'
import Balance from '#models/balance'

export default class BalanceUpdateService {
  /**
   * Update balance for users on First plan
   * Adds 5% to their current balance every 24 hours
   */
  async updateFirstPlanBalances() {
    const startTime = Date.now()
    Logger.info('💰 Starting balance update for First plan users...')

    try {
      const users = await User.query()
        .where('active_plan', 'First')
        .where('is_plan_active', true)

      if (users.length === 0) {
        Logger.info('ℹ️ No users found on First plan')
        return { updated: 0, failed: 0 }
      }

      let updated = 0
      let failed = 0

      for (const user of users) {
        try {
          const userBalance = await Balance.query().where('user_id', user.id).first()
          
          if (!userBalance) {
            Logger.warn(`⚠️ No balance found for user #${user.id}`)
            continue
          }

          const currentBalance = Number(userBalance.amount) || 0
          
          if (currentBalance === 0) {
            Logger.warn(`⚠️ User #${user.id} has zero balance`)
            continue
          }

          const increment = currentBalance * 0.05
          const newBalance = currentBalance + increment
          
          userBalance.amount = newBalance
          await userBalance.save()
          
          user.lastBalanceUpdate = DateTime.now()
          await user.save()

          updated++
          
          Logger.info(
            `✅ Updated user #${user.id} (${user.email}): ` +
            `$${currentBalance.toFixed(2)} → $${newBalance.toFixed(2)} (+$${increment.toFixed(2)})`
          )
        } catch (error) {
          failed++
          Logger.error(`❌ Failed to update user #${user.id}:`, error)
        }
      }

      const duration = Date.now() - startTime
      Logger.info(
        `✅ Balance update completed in ${duration}ms | ` +
        `Updated: ${updated} | Failed: ${failed} | Total: ${users.length}`
      )

      return { updated, failed, total: users.length }
    } catch (error) {
      Logger.error('❌ Balance update failed:', error)
      throw error
    }
  }

  /**
   * Update balance for users on Advanced plan
   * Adds 10% to their current balance every 24 hours
   */
  async updateAdvancedPlanBalances() {
    const startTime = Date.now()
    Logger.info('💰 Starting balance update for Advanced plan users...')

    try {
      const users = await User.query()
        .where('active_plan', 'Advanced')
        .where('is_plan_active', true)

      if (users.length === 0) {
        Logger.info('ℹ️ No users found on Advanced plan')
        return { updated: 0, failed: 0 }
      }

      let updated = 0
      let failed = 0

      for (const user of users) {
        try {
          const userBalance = await Balance.query().where('user_id', user.id).first()
          
          if (!userBalance) {
            Logger.warn(`⚠️ No balance found for user #${user.id}`)
            continue
          }

          const currentBalance = Number(userBalance.amount) || 0
          
          if (currentBalance === 0) {
            Logger.warn(`⚠️ User #${user.id} has zero balance`)
            continue
          }

          const increment = currentBalance * 0.10
          const newBalance = currentBalance + increment
          
          userBalance.amount = newBalance
          await userBalance.save()
          
          user.lastBalanceUpdate = DateTime.now()
          await user.save()

          updated++
          
          Logger.info(
            `✅ Updated user #${user.id} (${user.email}): ` +
            `$${currentBalance.toFixed(2)} → $${newBalance.toFixed(2)} (+$${increment.toFixed(2)})`
          )
        } catch (error) {
          failed++
          Logger.error(`❌ Failed to update user #${user.id}:`, error)
        }
      }

      const duration = Date.now() - startTime
      Logger.info(
        `✅ Balance update completed in ${duration}ms | ` +
        `Updated: ${updated} | Failed: ${failed} | Total: ${users.length}`
      )

      return { updated, failed, total: users.length }
    } catch (error) {
      Logger.error('❌ Balance update failed:', error)
      throw error
    }
  }

  /**
   * Update balance for users on Pro plan
   * Adds 30% to their current balance every 24 hours
   */
  async updateProPlanBalances() {
    const startTime = Date.now()
    Logger.info('💰 Starting balance update for Pro plan users...')

    try {
      const users = await User.query()
        .where('active_plan', 'Pro')
        .where('is_plan_active', true)

      if (users.length === 0) {
        Logger.info('ℹ️ No users found on Pro plan')
        return { updated: 0, failed: 0 }
      }

      let updated = 0
      let failed = 0

      for (const user of users) {
        try {
          const userBalance = await Balance.query().where('user_id', user.id).first()
          
          if (!userBalance) {
            Logger.warn(`⚠️ No balance found for user #${user.id}`)
            continue
          }

          const currentBalance = Number(userBalance.amount) || 0
          
          if (currentBalance === 0) {
            Logger.warn(`⚠️ User #${user.id} has zero balance`)
            continue
          }

          const increment = currentBalance * 0.30
          const newBalance = currentBalance + increment
          
          userBalance.amount = newBalance
          await userBalance.save()
          
          user.lastBalanceUpdate = DateTime.now()
          await user.save()

          updated++
          
          Logger.info(
            `✅ Updated user #${user.id} (${user.email}): ` +
            `$${currentBalance.toFixed(2)} → $${newBalance.toFixed(2)} (+$${increment.toFixed(2)})`
          )
        } catch (error) {
          failed++
          Logger.error(`❌ Failed to update user #${user.id}:`, error)
        }
      }

      const duration = Date.now() - startTime
      Logger.info(
        `✅ Balance update completed in ${duration}ms | ` +
        `Updated: ${updated} | Failed: ${failed} | Total: ${users.length}`
      )

      return { updated, failed, total: users.length }
    } catch (error) {
      Logger.error('❌ Balance update failed:', error)
      throw error
    }
  }

  /**
   * Update balance for users on Golden plan
   * Adds 50% to their current balance every 24 hours
   */
  async updateGoldenPlanBalances() {
    const startTime = Date.now()
    Logger.info('💰 Starting balance update for Golden plan users...')

    try {
      const users = await User.query()
        .where('active_plan', 'Golden')
        .where('is_plan_active', true)

      if (users.length === 0) {
        Logger.info('ℹ️ No users found on Golden plan')
        return { updated: 0, failed: 0 }
      }

      let updated = 0
      let failed = 0

      for (const user of users) {
        try {
          const userBalance = await Balance.query().where('user_id', user.id).first()
          
          if (!userBalance) {
            Logger.warn(`⚠️ No balance found for user #${user.id}`)
            continue
          }

          const currentBalance = Number(userBalance.amount) || 0
          
          if (currentBalance === 0) {
            Logger.warn(`⚠️ User #${user.id} has zero balance`)
            continue
          }

          const increment = currentBalance * 0.50
          const newBalance = currentBalance + increment
          
          userBalance.amount = newBalance
          await userBalance.save()
          
          user.lastBalanceUpdate = DateTime.now()
          await user.save()

          updated++
          
          Logger.info(
            `✅ Updated user #${user.id} (${user.email}): ` +
            `$${currentBalance.toFixed(2)} → $${newBalance.toFixed(2)} (+$${increment.toFixed(2)})`
          )
        } catch (error) {
          failed++
          Logger.error(`❌ Failed to update user #${user.id}:`, error)
        }
      }

      const duration = Date.now() - startTime
      Logger.info(
        `✅ Balance update completed in ${duration}ms | ` +
        `Updated: ${updated} | Failed: ${failed} | Total: ${users.length}`
      )

      return { updated, failed, total: users.length }
    } catch (error) {
      Logger.error('❌ Balance update failed:', error)
      throw error
    }
  }

  /**
   * Update all plans at once
   */
  async updateAllPlanBalances() {
    Logger.info('🚀 Starting balance update for all plans...')
    
    const results = {
      first: await this.updateFirstPlanBalances(),
      advanced: await this.updateAdvancedPlanBalances(),
      pro: await this.updateProPlanBalances(),
      golden: await this.updateGoldenPlanBalances(),
    }

    const totalUpdated = results.first.updated + results.advanced.updated + 
                        results.pro.updated + results.golden.updated
    const totalFailed = results.first.failed + results.advanced.failed + 
                       results.pro.failed + results.golden.failed

    Logger.info(
      `🎉 All plans updated! Total: ${totalUpdated} updated, ${totalFailed} failed`
    )

    return results
  }

  /**
   * Update balance for a specific user (manual trigger)
   */
  async updateUserBalance(userId: number) {
    const user = await User.findOrFail(userId)

    const userBalance = await Balance.query().where('user_id', user.id).first()
    
    if (!userBalance) {
      throw new Error('User balance not found')
    }

    const currentBalance = Number(userBalance.amount) || 0
    
    // Determine increment based on plan
    let incrementRate = 0
    switch (user.activePlan) {
      case 'First':
        incrementRate = 0.05
        break
      case 'Advanced':
        incrementRate = 0.10
        break
      case 'Pro':
        incrementRate = 0.30
        break
      case 'Golden':
        incrementRate = 0.50
        break
      default:
        throw new Error('Invalid plan')
    }

    const increment = currentBalance * incrementRate
    const newBalance = currentBalance + increment

    userBalance.amount = newBalance
    await userBalance.save()
    
    user.lastBalanceUpdate = DateTime.now()
    await user.save()

    Logger.info(
      `✅ Manually updated user #${user.id} (${user.activePlan} plan): ` +
      `$${currentBalance.toFixed(2)} → $${newBalance.toFixed(2)}`
    )

    return user
  }

  /**
   * Get statistics about balance updates
   */
  async getUpdateStats() {
    const stats = await Database
      .from('balances')
      .join('users', 'users.id', 'balances.user_id')
      .whereIn('users.active_plan', ['First', 'Advanced', 'Pro', 'Golden'])
      .where('users.is_plan_active', true)
      .select(
        Database.raw('COUNT(*) as total_users'),
        Database.raw('SUM(balances.amount) as total_balance'),
        Database.raw('AVG(balances.amount) as average_balance'),
        Database.raw('MAX(users.last_balance_update) as last_update')
      )
      .first()

    return stats
  }
}