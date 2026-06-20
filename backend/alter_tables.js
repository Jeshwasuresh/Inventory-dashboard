const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // Add column to amazon_purchases if it doesn't exist
    db.run("ALTER TABLE amazon_purchases ADD COLUMN quantity_out_of_total TEXT;", (err) => {
        if (err && !err.message.includes("duplicate column name")) {
            console.error("Error altering amazon_purchases:", err.message);
        } else {
            console.log("amazon_purchases altered successfully or column already exists.");
        }
    });

    // Add column to po_purchases
    db.run("ALTER TABLE po_purchases ADD COLUMN quantity_out_of_total TEXT;", (err) => {
        if (err && !err.message.includes("duplicate column name")) {
            console.error("Error altering po_purchases:", err.message);
        } else {
            console.log("po_purchases altered successfully or column already exists.");
        }
    });

    // Add column to cash_purchases
    db.run("ALTER TABLE cash_purchases ADD COLUMN quantity_out_of_total TEXT;", (err) => {
        if (err && !err.message.includes("duplicate column name")) {
            console.error("Error altering cash_purchases:", err.message);
        } else {
            console.log("cash_purchases altered successfully or column already exists.");
        }
    });
});

db.close();
