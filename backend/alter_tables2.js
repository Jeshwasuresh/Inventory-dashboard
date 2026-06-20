const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const tables = ['amazon_purchases', 'po_purchases', 'cash_purchases'];
const columns = ['current_quantity INTEGER DEFAULT 0', 'total_quantity INTEGER DEFAULT 0'];

db.serialize(() => {
    tables.forEach(table => {
        columns.forEach(col => {
            db.run(`ALTER TABLE ${table} ADD COLUMN ${col};`, (err) => {
                if (err && !err.message.includes("duplicate column name")) {
                    console.error(`Error altering ${table} with ${col}:`, err.message);
                } else {
                    console.log(`${table} altered successfully with ${col} or column already exists.`);
                }
            });
        });
    });
});

db.close();
