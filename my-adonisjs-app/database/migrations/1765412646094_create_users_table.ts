import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      // table.uuid('id').primary().defaultTo(this.raw('uuid_generate_v4()'))
      table.string('full_name').nullable()
      table.string('email', 254).notNullable().unique()
      table.string('user_name').nullable()
      table.string('password').notNullable()
      table.string('country').nullable()
      table.boolean('isKYCVerified').notNullable().defaultTo("unverified")
      table.string('active_plan').nullable()
      table.boolean('is_plan_active').notNullable().defaultTo(false)
      table.dateTime('last_balance_update').nullable().nullable()
      
      // table.integer('requestAmount').notNullable().defaultTo(0)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}