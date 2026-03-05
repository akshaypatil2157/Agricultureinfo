const express = require("express");
const router = express.Router();
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "akshay",
    database: "agriculture"
});

// Save Farmer Data
router.post("/save-farmer", (req, res) => {
    const { farmer_name, mobile_number, village_name, code_7_12 } = req.body;

    const sql = `
        INSERT INTO farmers(farmer_name, mobile_number, village_name, code_7_12)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [farmer_name, mobile_number, village_name, code_7_12], (err) => {
        if (err) {
            console.log(err);
            return res.json({ success: false, message: "Error saving farmer" });
        }
        res.json({ success: true, message: "Farmer saved successfully!" });
    });
});

module.exports = router;
