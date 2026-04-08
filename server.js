const path = require("path");
const express = require("express");
const { db, initializeDatabase } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

initializeDatabase();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {
  const query = "SELECT * FROM products ORDER BY id DESC";
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch products." });
    }
    return res.json(rows);
  });
});

app.get("/api/products/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch product." });
    }
    if (!row) {
      return res.status(404).json({ message: "Product not found." });
    }
    return res.json(row);
  });
});

app.post("/api/orders", (req, res) => {
  const { customerName, email, items } = req.body;

  if (!customerName || !email || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Invalid order payload." });
  }

  const productIds = items.map((item) => item.productId);
  const placeholders = productIds.map(() => "?").join(",");

  db.all(
    `SELECT id, price FROM products WHERE id IN (${placeholders})`,
    productIds,
    (err, products) => {
      if (err) {
        return res.status(500).json({ message: "Failed to validate order." });
      }

      if (products.length !== productIds.length) {
        return res.status(400).json({ message: "Some products are invalid." });
      }

      const priceMap = new Map(products.map((p) => [p.id, p.price]));
      const normalizedItems = items.map((item) => ({
        productId: Number(item.productId),
        quantity: Math.max(1, Number(item.quantity) || 1),
        unitPrice: priceMap.get(Number(item.productId))
      }));

      const total = normalizedItems.reduce(
        (sum, item) => sum + item.quantity * item.unitPrice,
        0
      );

      db.run(
        "INSERT INTO orders (customer_name, email, total) VALUES (?, ?, ?)",
        [customerName, email, total],
        function insertOrder(insertErr) {
          if (insertErr) {
            return res.status(500).json({ message: "Failed to create order." });
          }

          const orderId = this.lastID;
          const itemQuery =
            "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)";

          let inserted = 0;
          normalizedItems.forEach((item) => {
            db.run(
              itemQuery,
              [orderId, item.productId, item.quantity, item.unitPrice],
              (itemErr) => {
                if (itemErr) {
                  return res
                    .status(500)
                    .json({ message: "Failed to save order items." });
                }
                inserted += 1;
                if (inserted === normalizedItems.length) {
                  return res.status(201).json({
                    message: "Order placed successfully.",
                    orderId,
                    total: Number(total.toFixed(2))
                  });
                }
                return null;
              }
            );
          });
          return null;
        }
      );
      return null;
    }
  );
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

