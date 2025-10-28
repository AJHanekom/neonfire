export function up(knex) {
  return knex.schema.createTable("users", (table) => {
    // Primary Key and ID
    table.increments("id").primary();

    // Core User Data (with unique constraints for safety)
    table.string("username", 255).notNullable().unique();
    table.string("email", 255).notNullable().unique();

    // Optional Fields
    table.string("first_name", 255);
    table.string("last_name", 255);

    // Standard Timestamps (created_at and updated_at)
    // (The 'true, true' syntax means it should use `defaultTo(knex.fn.now())` for created_at
    // and automatically update updated_at on changes)
    table.timestamps(true, true);
  });
}

// exports.down is run when you rollback the migration (e.g., deleting the table)
export function down(knex) {
  return knex.schema.dropTable("users");
}
