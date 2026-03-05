const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const farmerRoutes = require("./farmerRoutes");
const app = express();
app.use(express.json());
app.use(cors());  // allow all origins temporarily




app.use(cors({
  origin: "*",
  methods: ["GET", "POST"],
  credentials: true
}));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "akshay",
    database: "farmer"
});

db.connect(err => {
    if (err) {
        console.log("❌ MySQL error:", err);
        return;
    }
    console.log("✅ MySQL Connected!");
});

//farmer data
app.use("/api", farmerRoutes);
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username=? AND password=?";

    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.log("❌ SQL Error:", err);
            return res.status(500).json({ error: "Server error" });
        }

        if (result.length > 0) {
            return res.json({ success: true });
        }

        res.json({ success: false });
    });
});
app.post("/crop/save", (req, res) => {
  const { crop_name, crop_weight, crop_rate, crop_total } = req.body;

  const sql =
    "INSERT INTO fcrop(crop_name, crop_weight, crop_rate, crop_total) VALUES (?, ?, ?, ?)";

  db.query(sql, [crop_name, crop_weight, crop_rate, crop_total], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ message: "Crop Data Saved!" });
  });
});

app.post("/savePesticides", (req, res) => {
  const { pesticides, total } = req.body;

  const sql =
    "INSERT INTO fpest(pesticides, total_amount) VALUES (?, ?)";

  db.query(sql, [pesticides, total], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Saved Successfully" });
  });
});

// app.post("/api/save-farmer", (req, res) => {
//     const { farmer_name, mobile_number, village_name, code_7_12 } = req.body;

//     const sql = `
//         INSERT INTO farmers (farmer_name, mobile_number, village_name, code_7_12)
//         VALUES (?, ?, ?, ?)
//     `;

//     db.query(sql, [farmer_name, mobile_number, village_name, code_7_12], (err) => {
//         if (err) {
//             console.log("❌ SQL Error:", err);
//             return res.json({ success: false });
//         }
//         res.json({ success: true });
//     });
//});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});


