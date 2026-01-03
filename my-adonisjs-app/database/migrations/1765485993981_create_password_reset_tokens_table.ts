import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'password_reset_tokens'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('email').notNullable() // ← This line might be missing
      table.string('token').notNullable()
      table.timestamps(true, true) // MySQL equivalent for created_at and updated_at
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}