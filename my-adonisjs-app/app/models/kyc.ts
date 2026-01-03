import { DateTime } from 'luxon'
import { BaseModel, column,belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from './user.js'


export default class Kyc extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number
  
  @column()
  declare idFrontUrl: string

  @column()
  declare idFrontPublicId: string

   @column()
  declare idBackUrl: string

@column()
  declare idBackPublicId: string

   @column()
  declare selfieUrl: string

    @column()
  declare selfiePublicId: string

   @column()
  declare status: 'pending' | 'approved' | 'rejected' | null

   @column()
  declare rejectionReason: string | null

    @column.dateTime()
  declare submittedAt: DateTime

   @column.dateTime()
  declare reviewedAt: DateTime | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

   @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}