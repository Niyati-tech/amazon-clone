# Amazon Clone (HTML/CSS/JS + Node + SQLite)

This is a full-stack Amazon-style clone project for your GitHub portfolio.

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: SQLite

## Features

- Product listing from database
- Search products by title/description/category
- Add items to cart
- Place order (saved to database)
- Responsive layout

## Project Structure

```
amazon-clone/
  public/
    index.html
    styles.css
    script.js
  data/
    .gitkeep
  db.js
  server.js
  package.json
  .gitignore
```

## Run Locally

1. Open terminal in project folder:
   ```bash
   cd amazon-clone
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start server:
   ```bash
   npm start
   ```
4. Open:
   - [http://localhost:3000](http://localhost:3000)

## Database

- SQLite file will be auto-created at `data/store.db`.
- Products are auto-seeded on first run.

## Push to GitHub

1. Create a new repository on GitHub (for example `amazon-clone`).
2. Run:

```bash
git init
git add .
git commit -m "Initial full-stack amazon clone"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/amazon-clone.git
git push -u origin main
```

## Notes

- This is a portfolio learning project inspired by e-commerce flows.
- You can extend it with login, payments, admin panel, and wishlist.

