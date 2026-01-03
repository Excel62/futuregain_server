import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'withdrawals'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().notNullable()
      table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE')
      table.decimal('amount', 14, 2).notNullable().defaultTo(0.00)
      table.string('currency', 10).notNullable() // ISO 4217
      table.string('address', 255).notNullable()
      table.string('status', 20).notNullable().defaultTo('pending')
      table.timestamps(true, true) // MySQL equivalent for created_at and updated_at
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}