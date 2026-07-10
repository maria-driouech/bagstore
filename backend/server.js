const express = require("express");
const sql = require("./db");
const path = require("path");

const app = express();

app.use(express.json());

// باش يفتح ملفات frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// API تجيب المنتجات
app.get("/api/products", async (req, res) => {
    try {
        const result = await sql.query("SELECT * FROM Product");
        res.json(result.recordset);
    } catch (err) {
        console.log(err);
        res.status(500).send("Database Error");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});