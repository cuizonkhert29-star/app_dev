const express = require("express");
const bodyParser = require("body-parser");
const db = require("./database");

const app = express();
app.use(bodyParser.json());

const PORT = 3000;

// GET all products
app.get("/cuizon/products", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// GET single product
app.get("/cuizon/products/:id", (req, res) => {
  db.get("SELECT * FROM products WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json(err);
    res.json(row);
  });
});

// POST create product
app.post("/cuizon/products", (req, res) => {
  const { product, price } = req.body;

  db.run(
    "INSERT INTO products (product, price) VALUES (?, ?)",
    [product, price],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID, product, price });
    }
  );
});

// PUT update product
app.put("/cuizon/products/:id", (req, res) => {
  const { product, price } = req.body;

  db.run(
    "UPDATE products SET product = ?, price = ? WHERE id = ?",
    [product, price, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ updated: this.changes });
    }
  );
});

// DELETE product
app.delete("/cuizon/products/:id", (req, res) => {
  db.run(
    "DELETE FROM products WHERE id = ?",
    req.params.id,
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ deleted: this.changes });
    }
  );
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});