import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'kycs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
     table.integer('user_id').unsigned().notNullable()
      table.string('id_front_url')
      table.string('id_front_public_id')
      table.string('id_back_url')
      table.string('id_back_public_id')
      table.string('selfie_url')
      table.string('selfie_public_id')

      table.enum('status', ['pending', 'approved', 'rejected']).nullable()
      table.text('rejection_reason').nullable()

       table.timestamp('submitted_at')
      table.timestamp('reviewed_at').nullable()

      table.dateTime('created_at').notNullable()
      table.dateTime('updated_at').notNullable()

      table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}