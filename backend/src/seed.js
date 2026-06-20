const db = require('./database');

const items = [
    { table: 'Table-01', no: 1, name: 'ESP32', quantity: 7 },
    { table: 'Table-01', no: 2, name: 'LCD Display', quantity: 1 },
    { table: 'Table-01', no: 3, name: 'Raspberry Pi', quantity: 2 },
    { table: 'Table-01', no: 4, name: 'ESP32 Expansion', quantity: 2 },
    { table: 'Table-01', no: 5, name: 'Jetson Nano', quantity: 2 },
    { table: 'Table-01', no: 6, name: 'Logitech Camera', quantity: 4 },
    { table: 'Table-01', no: 7, name: 'Logitech Webcam', quantity: 4 },
    { table: 'Table-01', no: 8, name: 'Lamp', quantity: 1 },
    { table: 'Table-01', no: 9, name: 'Tab (Panasonic)', quantity: 1 },
    { table: 'Table-01', no: 10, name: 'CPU', quantity: 1 },
    { table: 'Table-01', no: 11, name: 'Camera Connector', quantity: 1 },
    { table: 'Table-01', no: 12, name: 'USB to C Cable', quantity: 1 },
    { table: 'Table-01', no: 13, name: 'C to C Cable', quantity: 1 },
    { table: 'Table-01', no: 14, name: 'Tab Port (Power)', quantity: 1 },
    { table: 'Table-01', no: 15, name: 'Ethernet Cable', quantity: 1 },
    { table: 'Table-02', no: 16, name: 'AC/DC Adapter', quantity: 1 },
    { table: 'Table-02', no: 17, name: 'Remote', quantity: 1 },
    { table: 'Table-02', no: 18, name: 'USB to USB', quantity: 1 },
    { table: 'Table-02', no: 19, name: 'TUS Webcam', quantity: 2 },
    { table: 'Table-02', no: 20, name: 'USB C Type', quantity: 2 },
    { table: 'Table-02', no: 21, name: 'USB B Type', quantity: 1 },
    { table: 'Table-02', no: 22, name: 'POE Port (Netgear)', quantity: 1 },
    { table: 'Table-02', no: 23, name: 'USB Cable (Ext)', quantity: 2 },
    { table: 'Table-02', no: 24, name: 'Female to Male', quantity: 1 },
    { table: 'Table-02', no: 25, name: 'Goggle', quantity: 1 },
    { table: 'Table-03', no: 26, name: 'Laptop', quantity: 1 },
    { table: 'Table-03', no: 27, name: 'Coverall', quantity: 1 },
    { table: 'Table-04', no: 28, name: 'Jumper Wire', quantity: 1 },
    { table: 'Table-04', no: 29, name: 'Cutting Plier', quantity: 1 },
    { table: 'Table-04', no: 30, name: 'UHF RFID Reader', quantity: 1 },
    { table: 'Table-04', no: 31, name: 'Soldering Kit', quantity: 1 },
    { table: 'Table-04', no: 32, name: 'Motor (Small)', quantity: 2 },
    { table: 'Table-04', no: 33, name: 'Solid State Relay', quantity: 1 },
    { table: 'Table-04', no: 34, name: 'Ultrasonic Sensor', quantity: 3 },
    { table: 'Table-04', no: 35, name: 'IR Sensor', quantity: 3 },
    { table: 'Table-04', no: 36, name: 'Speaker (Small)', quantity: 2 },
    { table: 'Table-04', no: 37, name: '12V Battery', quantity: 1 },
    { table: 'Table-04', no: 38, name: 'Nut & Bolt Set', quantity: 1 },
    { table: 'Table-04', no: 39, name: 'RFID Label', quantity: 60 },
    { table: 'Table-04', no: 40, name: 'Tab Power Adapter', quantity: 3 },
    { table: 'Table-04', no: 41, name: 'B-Type Cable', quantity: 1 },
    { table: 'Table-04', no: 42, name: 'SMPS Power Supply', quantity: 1 },
    { table: 'Table-04', no: 43, name: 'Bosch GAL 18V-40', quantity: 1 },
    { table: 'Table-04', no: 44, name: 'Fingerprint Sensor', quantity: 1 },
    { table: 'Table-04', no: 45, name: 'Digital Multimeter', quantity: 1 },
    { table: 'Table-05', no: 46, name: 'Wireless Mouse', quantity: 1 },
    { table: 'Table-05', no: 47, name: 'HDMI to HDMI', quantity: 1 },
    { table: 'Table-05', no: 48, name: 'Power Adapter', quantity: 1 },
    { table: 'Table-05', no: 49, name: 'UHF RFID Reader', quantity: 1 }
];

db.serialize(() => {
    // Clear existing data just to be safe if run multiple times
    db.run("DELETE FROM items");

    const stmt = db.prepare("INSERT INTO items (item_no, item_name, quantity, table_name) VALUES (?, ?, ?, ?)");
    for (const item of items) {
        stmt.run(item.no, item.name, item.quantity, item.table);
    }
    stmt.finalize();

    console.log("Database seeded successfully with", items.length, "items.");
});

// Close database connection
db.close();
