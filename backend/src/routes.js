const express = require('express');
const router = express.Router();
const db = require('./database');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../uploads/'));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// GET /api/items - Fetch all items
router.get('/items', (req, res) => {
    db.all("SELECT * FROM items ORDER BY table_name, item_no", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// GET /api/items/search - Search items
router.get('/items/search', (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.json([]);
    }
    
    // Case insensitive search
    const searchQuery = `%${q}%`;
    db.all(
        "SELECT * FROM items WHERE item_name LIKE ? OR table_name LIKE ? ORDER BY item_name LIMIT 10", 
        [searchQuery, searchQuery], 
        (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        }
    );
});

// UPDATE /api/items/:id/update - Update quantity
router.put('/items/:id/update', express.json(), (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity === undefined || quantity < 0) {
        return res.status(400).json({ error: "Invalid quantity" });
    }

    db.run(
        "UPDATE items SET quantity = ? WHERE id = ?",
        [quantity, id],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: "Item not found" });
            }
            res.json({ success: true, message: "Quantity updated", changes: this.changes });
        }
    );
});

// UPDATE /api/items/:id/location - Update item location
router.put('/items/:id/location', express.json(), (req, res) => {
    const { id } = req.params;
    const { table_name, row_name } = req.body;

    if (!table_name) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const final_row_name = row_name || '';

    db.run(
        "UPDATE items SET table_name = ?, row_name = ? WHERE id = ?",
        [table_name, final_row_name, id],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: "Item not found" });
            }
            res.json({ success: true, message: "Location updated", changes: this.changes });
        }
    );
});

// POST /api/items - Add a new item
router.post('/items', express.json(), (req, res) => {
    const { item_name, table_name, quantity, row_name } = req.body;

    if (!item_name || !table_name || quantity === undefined) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    
    const final_row_name = row_name || '';

    // Determine the next item_no overall roughly
    db.get("SELECT MAX(item_no) as max_no FROM items", (err, row) => {
        if (err) {
             res.status(500).json({ error: err.message });
             return;
        }
        
        const next_no = (row.max_no || 0) + 1;
        
        db.run(
            "INSERT INTO items (item_no, item_name, quantity, table_name, row_name) VALUES (?, ?, ?, ?, ?)",
            [next_no, item_name, quantity, table_name, final_row_name],
            function (insertErr) {
                if (insertErr) {
                    res.status(500).json({ error: insertErr.message });
                    return;
                }
                res.status(201).json({
                    id: this.lastID,
                    item_no: next_no,
                    item_name,
                    quantity,
                    table_name,
                    row_name: final_row_name
                });
            }
        );
    });
});

// DELETE /api/items/:id - Delete an item
router.delete('/items/:id', (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM items WHERE id = ?", [id], function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: "Item not found" });
        }
        res.json({ success: true, message: "Item deleted" });
    });
});

// ==== AMAZON MATERIAL REGISTER ROUTES ====

// GET /api/amazon - Fetch all amazon purchases
router.get('/amazon', (req, res) => {
    db.all("SELECT * FROM amazon_purchases ORDER BY id", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// POST /api/amazon - Add a new amazon purchase
const amazonUpload = upload.fields([
    { name: 'image_1', maxCount: 1 },
    { name: 'image_2', maxCount: 1 },
    { name: 'image_3', maxCount: 1 },
    { name: 'image_4', maxCount: 1 }
]);

router.post('/amazon', amazonUpload, (req, res) => {
    const {
        invoice_no, date_of_receipt, service_connect_approval_no,
        item_description, project_name, dept, value, gst, total_value,
        received_by, security_check, remarks, balance, current_quantity, total_quantity
    } = req.body;

    const image_1 = req.files['image_1'] ? '/uploads/' + req.files['image_1'][0].filename : '';
    const image_2 = req.files['image_2'] ? '/uploads/' + req.files['image_2'][0].filename : '';
    const image_3 = req.files['image_3'] ? '/uploads/' + req.files['image_3'][0].filename : '';
    const image_4 = req.files['image_4'] ? '/uploads/' + req.files['image_4'][0].filename : '';

    db.run(
        `INSERT INTO amazon_purchases (
            invoice_no, date_of_receipt, service_connect_approval_no, item_description, 
            project_name, dept, value, gst, total_value, received_by, security_check, 
            remarks, balance, current_quantity, total_quantity, image_1, image_2, image_3, image_4
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            invoice_no || '', date_of_receipt || '', service_connect_approval_no || '',
            item_description || '', project_name || '', dept || '', value || 0, gst || '',
            total_value || 0, received_by || '', security_check || '', remarks || '',
            balance || 0, current_quantity || 0, total_quantity || 0, image_1, image_2, image_3, image_4
        ],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ id: this.lastID, message: "Amazon purchase added" });
        }
    );
});

// PUT /api/amazon/:id - Update an amazon purchase
router.put('/amazon/:id', amazonUpload, (req, res) => {
    const { id } = req.params;
    const {
        invoice_no, date_of_receipt, service_connect_approval_no,
        item_description, project_name, dept, value, gst, total_value,
        received_by, security_check, remarks, balance, current_quantity, total_quantity
    } = req.body;

    // Build exactly what we're going to update
    const updates = [];
    const params = [];

    const addUpdate = (col, val) => {
        updates.push(`${col} = ?`);
        params.push(val);
    };

    if (invoice_no !== undefined) addUpdate('invoice_no', invoice_no);
    if (date_of_receipt !== undefined) addUpdate('date_of_receipt', date_of_receipt);
    if (service_connect_approval_no !== undefined) addUpdate('service_connect_approval_no', service_connect_approval_no);
    if (item_description !== undefined) addUpdate('item_description', item_description);
    if (project_name !== undefined) addUpdate('project_name', project_name);
    if (dept !== undefined) addUpdate('dept', dept);
    if (value !== undefined) addUpdate('value', value);
    if (gst !== undefined) addUpdate('gst', gst);
    if (total_value !== undefined) addUpdate('total_value', total_value);
    if (received_by !== undefined) addUpdate('received_by', received_by);
    if (security_check !== undefined) addUpdate('security_check', security_check);
    if (remarks !== undefined) addUpdate('remarks', remarks);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);
    if (balance !== undefined) addUpdate('balance', balance);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);

    // Explicitly handle removal signals
    if (req.body.remove_image_1 === 'true') addUpdate('image_1', '');
    if (req.body.remove_image_2 === 'true') addUpdate('image_2', '');
    if (req.body.remove_image_3 === 'true') addUpdate('image_3', '');
    if (req.body.remove_image_4 === 'true') addUpdate('image_4', '');

    // Dynamic images updating if new ones are uploaded (overrides removal if both happen)
    if (req.files && req.files['image_1']) addUpdate('image_1', '/uploads/' + req.files['image_1'][0].filename);
    if (req.files && req.files['image_2']) addUpdate('image_2', '/uploads/' + req.files['image_2'][0].filename);
    if (req.files && req.files['image_3']) addUpdate('image_3', '/uploads/' + req.files['image_3'][0].filename);
    if (req.files && req.files['image_4']) addUpdate('image_4', '/uploads/' + req.files['image_4'][0].filename);

    if (updates.length === 0) {
        return res.json({ success: true, message: "No changes" });
    }

    params.push(id);

    const query = `UPDATE amazon_purchases SET ${updates.join(', ')} WHERE id = ?`;
    
    db.run(query, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, changes: this.changes });
    });
});

// DELETE /api/amazon/:id - Delete amazon purchase
router.delete('/amazon/:id', (req, res) => {
    const { id } = req.params;
    
    // Optional: Fetch record to delete files from disk before deleting record
    db.run("DELETE FROM amazon_purchases WHERE id = ?", [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});



// ==== PO MATERIAL REGISTER ROUTES ====

// GET /api/po
router.get('/po', (req, res) => {
    db.all("SELECT * FROM po_purchases ORDER BY id", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// POST /api/po
router.post('/po', amazonUpload, (req, res) => {
    const {
        po_no_date, date_of_receipt, item_description, project_name, dept, 
        value, gst, total_value, received_by, security_check, remarks, current_quantity, total_quantity
    } = req.body;

    const image_1 = req.files['image_1'] ? '/uploads/' + req.files['image_1'][0].filename : '';
    const image_2 = req.files['image_2'] ? '/uploads/' + req.files['image_2'][0].filename : '';
    const image_3 = req.files['image_3'] ? '/uploads/' + req.files['image_3'][0].filename : '';
    const image_4 = req.files['image_4'] ? '/uploads/' + req.files['image_4'][0].filename : '';

    db.run(
        `INSERT INTO po_purchases (
            po_no_date, date_of_receipt, item_description, project_name, dept, 
            value, gst, total_value, received_by, security_check, remarks, current_quantity, total_quantity,
            image_1, image_2, image_3, image_4
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            po_no_date || '', date_of_receipt || '', item_description || '', 
            project_name || '', dept || '', value || 0, gst || '',
            total_value || 0, received_by || '', security_check || '', remarks || '', current_quantity || 0, total_quantity || 0,
            image_1, image_2, image_3, image_4
        ],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID, message: "po purchase added" });
        }
    );
});

// PUT /api/po/:id
router.put('/po/:id', amazonUpload, (req, res) => {
    const { id } = req.params;
    const {
        po_no_date, date_of_receipt, item_description, project_name, dept, 
        value, gst, total_value, received_by, security_check, remarks, current_quantity, total_quantity
    } = req.body;

    const updates = [];
    const params = [];

    const addUpdate = (col, val) => {
        updates.push(`${col} = ?`);
        params.push(val);
    };

    if (po_no_date !== undefined) addUpdate('po_no_date', po_no_date);
    if (date_of_receipt !== undefined) addUpdate('date_of_receipt', date_of_receipt);
    if (item_description !== undefined) addUpdate('item_description', item_description);
    if (project_name !== undefined) addUpdate('project_name', project_name);
    if (dept !== undefined) addUpdate('dept', dept);
    if (value !== undefined) addUpdate('value', value);
    if (gst !== undefined) addUpdate('gst', gst);
    if (total_value !== undefined) addUpdate('total_value', total_value);
    if (received_by !== undefined) addUpdate('received_by', received_by);
    if (security_check !== undefined) addUpdate('security_check', security_check);
    if (remarks !== undefined) addUpdate('remarks', remarks);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);

    if (req.body.remove_image_1 === 'true') addUpdate('image_1', '');
    if (req.body.remove_image_2 === 'true') addUpdate('image_2', '');
    if (req.body.remove_image_3 === 'true') addUpdate('image_3', '');
    if (req.body.remove_image_4 === 'true') addUpdate('image_4', '');

    if (req.files && req.files['image_1']) addUpdate('image_1', '/uploads/' + req.files['image_1'][0].filename);
    if (req.files && req.files['image_2']) addUpdate('image_2', '/uploads/' + req.files['image_2'][0].filename);
    if (req.files && req.files['image_3']) addUpdate('image_3', '/uploads/' + req.files['image_3'][0].filename);
    if (req.files && req.files['image_4']) addUpdate('image_4', '/uploads/' + req.files['image_4'][0].filename);

    if (updates.length === 0) return res.json({ success: true, message: "No changes" });

    params.push(id);

    db.run(`UPDATE po_purchases SET ${updates.join(', ')} WHERE id = ?`, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, changes: this.changes });
    });
});

// DELETE /api/po/:id
router.delete('/po/:id', (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM po_purchases WHERE id = ?", [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});


// ==== CASH MATERIAL REGISTER ROUTES ====

// GET /api/cash
router.get('/cash', (req, res) => {
    db.all("SELECT * FROM cash_purchases ORDER BY id", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// POST /api/cash
router.post('/cash', amazonUpload, (req, res) => {
    const {
        date, approval_state, invoice_no, date_of_receipt, 
        item_description, project_name, dept, value, gst, total_value,
        received_by, security_check, remarks, current_quantity, total_quantity
    } = req.body;

    const image_1 = req.files['image_1'] ? '/uploads/' + req.files['image_1'][0].filename : '';
    const image_2 = req.files['image_2'] ? '/uploads/' + req.files['image_2'][0].filename : '';
    const image_3 = req.files['image_3'] ? '/uploads/' + req.files['image_3'][0].filename : '';

    db.run(
        `INSERT INTO cash_purchases (
            date, approval_state, invoice_no, date_of_receipt, 
            item_description, project_name, dept, value, gst, total_value, 
            received_by, security_check, remarks, current_quantity, total_quantity, image_1, image_2, image_3
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            date || '', approval_state || '', invoice_no || '', date_of_receipt || '', 
            item_description || '', project_name || '', dept || '', value || 0, gst || '',
            total_value || 0, received_by || '', security_check || '', remarks || '', current_quantity || 0, total_quantity || 0,
            image_1, image_2, image_3
        ],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID, message: "cash purchase added" });
        }
    );
});

// PUT /api/cash/:id
router.put('/cash/:id', amazonUpload, (req, res) => {
    const { id } = req.params;
    const {
        date, approval_state, invoice_no, date_of_receipt, 
        item_description, project_name, dept, value, gst, total_value,
        received_by, security_check, remarks, current_quantity, total_quantity
    } = req.body;

    const updates = [];
    const params = [];

    const addUpdate = (col, val) => {
        updates.push(`${col} = ?`);
        params.push(val);
    };

    if (date !== undefined) addUpdate('date', date);
    if (approval_state !== undefined) addUpdate('approval_state', approval_state);
    if (invoice_no !== undefined) addUpdate('invoice_no', invoice_no);
    if (date_of_receipt !== undefined) addUpdate('date_of_receipt', date_of_receipt);
    if (item_description !== undefined) addUpdate('item_description', item_description);
    if (project_name !== undefined) addUpdate('project_name', project_name);
    if (dept !== undefined) addUpdate('dept', dept);
    if (value !== undefined) addUpdate('value', value);
    if (gst !== undefined) addUpdate('gst', gst);
    if (total_value !== undefined) addUpdate('total_value', total_value);
    if (received_by !== undefined) addUpdate('received_by', received_by);
    if (security_check !== undefined) addUpdate('security_check', security_check);
    if (remarks !== undefined) addUpdate('remarks', remarks);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);
    if (current_quantity !== undefined) addUpdate('current_quantity', current_quantity);
    if (total_quantity !== undefined) addUpdate('total_quantity', total_quantity);

    if (req.body.remove_image_1 === 'true') addUpdate('image_1', '');
    if (req.body.remove_image_2 === 'true') addUpdate('image_2', '');
    if (req.body.remove_image_3 === 'true') addUpdate('image_3', '');

    if (req.files && req.files['image_1']) addUpdate('image_1', '/uploads/' + req.files['image_1'][0].filename);
    if (req.files && req.files['image_2']) addUpdate('image_2', '/uploads/' + req.files['image_2'][0].filename);
    if (req.files && req.files['image_3']) addUpdate('image_3', '/uploads/' + req.files['image_3'][0].filename);

    if (updates.length === 0) return res.json({ success: true, message: "No changes" });

    params.push(id);

    db.run(`UPDATE cash_purchases SET ${updates.join(', ')} WHERE id = ?`, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, changes: this.changes });
    });
});

// DELETE /api/cash/:id
router.delete('/cash/:id', (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM cash_purchases WHERE id = ?", [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});


// Quick Update Quantity - Amazon
router.put('/amazon/:id/quantity', express.json(), (req, res) => {
    const { current_quantity } = req.body;
    db.run(
        'UPDATE amazon_purchases SET current_quantity = ? WHERE id = ?',
        [current_quantity, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, changes: this.changes });
        }
    );
});

// Quick Update Quantity - PO
router.put('/po/:id/quantity', express.json(), (req, res) => {
    const { current_quantity } = req.body;
    db.run(
        'UPDATE po_purchases SET current_quantity = ? WHERE id = ?',
        [current_quantity, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, changes: this.changes });
        }
    );
});

// Quick Update Quantity - Cash
router.put('/cash/:id/quantity', express.json(), (req, res) => {
    const { current_quantity } = req.body;
    db.run(
        'UPDATE cash_purchases SET current_quantity = ? WHERE id = ?',
        [current_quantity, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, changes: this.changes });
        }
    );
});

module.exports = router;
