/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema
        .createTable('users', (table) => {
            table.increments('id').primary();
            table.string('firstName',255).notNullable();
            table.string('lastName',255).notNullable();
            table.string('email',255).unique().notNullable();
            table.string('phone',255);
            table.date('dateOfBirth');
            table.specificType('photoUrl', 'MEDIUMTEXT'); // Changed to MEDIUMTEXT to support large base64 images (up to 16MB)
            table.timestamps(true, true);
        })

        .createTable('follows', (table) => {
            table.integer('followerId').unsigned().references('id').inTable('users').onDelete('CASCADE');
            table.integer('followedId').unsigned().references('id').inTable('users').onDelete('CASCADE');
            table.primary(['followerId', 'followedId']); // Composite Primary Key
        });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema
        .dropTableIfExists('follows')
        .dropTableIfExists('users');
  
};
