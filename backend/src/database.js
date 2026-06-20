const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Determine path for persistent db file
const dbPath = path.resolve(__dirname, '../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Define our schema
        db.run(`CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            item_no INTEGER NOT NULL,
            item_name TEXT NOT NULL,
            quantity INTEGER NOT NULL,
            table_name TEXT NOT NULL,
            row_name TEXT DEFAULT ''
        )`, () => {
            // Add column to existing DB if it doesn't have it
            db.run("ALTER TABLE items ADD COLUMN row_name TEXT DEFAULT ''", (err) => {
                // Ignore if column already exists
            });
        });

        // Amazon Material Register schema
        db.run(`CREATE TABLE IF NOT EXISTS amazon_purchases (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_no TEXT,
            date_of_receipt TEXT,
            service_connect_approval_no TEXT,
            item_description TEXT,
            project_name TEXT,
            dept TEXT,
            value REAL,
            gst TEXT,
            total_value REAL,
            received_by TEXT,
            security_check TEXT,
            remarks TEXT,
            balance REAL,
            current_quantity INTEGER DEFAULT 0,
            total_quantity INTEGER DEFAULT 0,
            image_1 TEXT,
            image_2 TEXT,
            image_3 TEXT,
            image_4 TEXT
        )`);

        // PO Item Material Register schema
        db.run(`CREATE TABLE IF NOT EXISTS po_purchases (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            po_no_date TEXT,
            date_of_receipt TEXT,
            item_description TEXT,
            project_name TEXT,
            dept TEXT,
            value REAL,
            gst TEXT,
            total_value REAL,
            received_by TEXT,
            security_check TEXT,
            remarks TEXT,
            current_quantity INTEGER DEFAULT 0,
            total_quantity INTEGER DEFAULT 0,
            image_1 TEXT,
            image_2 TEXT,
            image_3 TEXT,
            image_4 TEXT
        )`);

        // Cash Purchase Material Register schema
        db.run(`CREATE TABLE IF NOT EXISTS cash_purchases (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            date TEXT,
            approval_state TEXT,
            invoice_no TEXT,
            date_of_receipt TEXT,
            item_description TEXT,
            project_name TEXT,
            dept TEXT,
            value REAL,
            gst TEXT,
            total_value REAL,
            received_by TEXT,
            security_check TEXT,
            remarks TEXT,
            current_quantity INTEGER DEFAULT 0,
            total_quantity INTEGER DEFAULT 0,
            image_1 TEXT,
            image_2 TEXT,
            image_3 TEXT
        )`);
    }
});

module.exports = db;
