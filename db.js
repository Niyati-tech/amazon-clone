const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.join(__dirname, "data", "store.db");
const db = new sqlite3.Database(dbPath);

function initializeDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT NOT NULL,
        rating REAL DEFAULT 4.0,
        category TEXT NOT NULL
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        email TEXT NOT NULL,
        total REAL NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        unit_price REAL NOT NULL,
        FOREIGN KEY(order_id) REFERENCES orders(id),
        FOREIGN KEY(product_id) REFERENCES products(id)
      )
    `);

    db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {
      if (err) {
        console.error("Failed to check product count:", err.message);
        return;
      }

      if (row.count === 0) {
        const seedProducts = [
          [
            "Wireless Headphones",
            "High-quality noise-cancelling headphones with 30-hour battery life.",
            79.99,
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
            4.5,
            "Electronics"
          ],
          [
            "Smart Watch",
            "Track your fitness, calls, and notifications in one stylish device.",
            129.99,
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
            4.3,
            "Wearables"
          ],
          [
            "Laptop Backpack",
            "Water-resistant backpack with anti-theft zipper and laptop sleeve.",
            39.99,
            "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=600",
            4.6,
            "Accessories"
          ],
          [
            "Mechanical Keyboard",
            "RGB backlit mechanical keyboard for gaming and productivity.",
            59.99,
            "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600",
            4.4,
            "Computers"
          ],
          [
            "Coffee Maker",
            "Programmable 12-cup coffee maker with auto shut-off.",
            49.99,
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
            4.2,
            "Home"
          ],
          [
            "Portable SSD 1TB",
            "Fast external SSD storage with USB-C support.",
            99.99,
            "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=600",
            4.7,
            "Storage"
          ]
        ];

        const insertQuery = `
          INSERT INTO products (title, description, price, image, rating, category)
          VALUES (?, ?, ?, ?, ?, ?)
        `;

        seedProducts.forEach((product) => {
          db.run(insertQuery, product);
        });
      }
    });
  });
}

module.exports = {
  db,
  initializeDatabase
};

