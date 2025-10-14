const express = require('express');
const db = require('../db'); // Import the Knex client instance

const router = express.Router();
const TABLE_NAME = 'users';

/**
 * Utility function to ensure the users table exists.
 * In a real application, this would be handled by Knex migrations.
 */
async function setupUserTable() {
    // Check if the table exists
    const exists = await db.schema.hasTable(TABLE_NAME);
    if (!exists) {
        console.log(`Creating table: ${TABLE_NAME}`);
        await db.schema.createTable(TABLE_NAME, (table) => {
            table.increments('id').primary();
            table.string('username').notNullable().unique();
            table.string('email').notNullable().unique();
            table.timestamps(true, true); // created_at and updated_at columns
        });
        console.log(`Table ${TABLE_NAME} created successfully.`);
    }
}

// Immediately try to set up the table when the app starts
setupUserTable().catch(err => console.error('Database setup failed:', err));


// POST /users - Create a new user
router.post('/', async (req, res, next) => {
    // Assuming body-parser (express.json()) is set up in your middleware/index.js
    const { username, email } = req.body;

    if (!username || !email) {
        return res.status(400).json({ status: 'fail', message: 'Username and email are required.' });
    }

    try {
        // KNEX USAGE EXAMPLE 1: Inserting data
        // Knex is used here. It doesn't matter if the underlying DB is SQLite or Postgres.
        const [id] = await db(TABLE_NAME).insert({ username, email });
        
        res.status(201).json({ 
            status: 'success', 
            message: 'User created', 
            data: { id, username, email } 
        });
    } catch (err) {
        console.error('Error creating user:', err);
        // Pass the error to the global error handler middleware/errorHandler.js
        next(err); 
    }
});


// GET /users - Retrieve all users
router.get('/', async (req, res, next) => {
    try {
        // KNEX USAGE EXAMPLE 2: Selecting data
        // The .select() method abstracts the query construction.
        const users = await db(TABLE_NAME).select('id', 'username', 'email', 'created_at');

        res.status(200).json({
            status: 'success',
            results: users.length,
            data: { users }
        });
    } catch (err) {
        console.error('Error fetching users:', err);
        next(err);
    }
});

module.exports = router;