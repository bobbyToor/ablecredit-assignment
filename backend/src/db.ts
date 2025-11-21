import knex, { Knex } from 'knex';
import { config } from './config';

export const db: Knex = knex({
  client: 'pg',
  connection: config.databaseUrl,
  pool: { min: 1, max: 10 },
});

export const initTables = async () => {
  const usersExists = await db.schema.hasTable('users');
  if (!usersExists) {
    await db.schema.createTable('users', (table) => {
      table.string('id').primary();
      table.string('email').notNullable().unique();
      table.string('password_hash').notNullable();
      table.timestamps(true, true);
    });
  }

  const filesExists = await db.schema.hasTable('files');
  if (!filesExists) {
    await db.schema.createTable('files', (table) => {
      table.string('id').primary();
      table.string('user_id').references('users.id');
      table.string('original_name').notNullable();
      table.string('storage_path').notNullable();
      table.string('mime_type').notNullable();
      table.bigInteger('size_bytes').notNullable();
      table.string('status').notNullable();
      table.jsonb('metadata');
      table.jsonb('report');
      table.text('failure_reason');
      table.timestamps(true, true);
      table.index('user_id', 'created_at');
    });
  }
};
