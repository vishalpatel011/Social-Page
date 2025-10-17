module.exports = {
    development: {
        client: 'mysql2',
        connection: {
            host: 'localhost',
            user: 'root',
            password: 'vishal123',
            database: 'indiaBuys'
        },
        migrations: {
            tableName: 'knex_migrations',
            directory: './migrations'
        }
    }
};