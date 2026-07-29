import sqlite3 from "sqlite3"
import { open } from "sqlite"
import path from "node:path"

async function createProductsTable() {
  const db = await open({
    filename: path.join("database.db"),
    driver: sqlite3.Database,
  })

  // Create products table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      artist TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT,
      genre TEXT,
      stock INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  console.log("Products table created successfully!")

  // Check if products exist
  const count = await db.get('SELECT COUNT(*) as total FROM products')
  
  if (count.total === 0) {
    console.log("Adding sample products...")
    
    const sampleProducts = [
      { title: 'Selling Dogma', artist: 'The Clouds', price: 44.99, image: 'logo.jpg', genre: 'rock', stock: 12 },
      { title: 'Echoes in Transit', artist: 'Silver Meadow', price: 38.59, image: 'logo.jpg', genre: 'indie', stock: 12 },
      { title: 'Midnight Parallels', artist: 'Neon Grove', price: 40.99, image: 'logo.jpg', genre: 'ambient', stock: 12 },
      { title: 'Paper Skies', artist: 'The Ivory Youth', price: 42.45, image: 'logo.jpg', genre: 'rock', stock: 12 },
      { title: 'Lost Cartography', artist: 'Atlas Hills', price: 39.99, image: 'logo.jpg', genre: 'folk', stock: 12 },
      { title: 'Seaside Reflections', artist: 'Drifted Pines', price: 41.59, image: 'logo.jpg', genre: 'ambient', stock: 12 },
      { title: 'Quiet Wars', artist: 'Northern Glow', price: 37.66, image: 'logo.jpg', genre: 'indie', stock: 12 },
      { title: 'Blossom and Rust', artist: 'Faded Echoes', price: 45.99, image: 'logo.jpg', genre: 'indie', stock: 12 },
      { title: 'Broken Glow', artist: 'Static Empire', price: 43.99, image: 'logo.jpg', genre: 'punk', stock: 12 },
      { title: 'Dreams of Glass', artist: 'Wild Lanterns', price: 46.69, image: 'logo.jpg', genre: 'indie', stock: 12 }
    ]
    
    for (const product of sampleProducts) {
      await db.run(
        'INSERT INTO products (title, artist, price, image, genre, stock) VALUES (?, ?, ?, ?, ?, ?)',
        [product.title, product.artist, product.price, product.image, product.genre, product.stock]
      )
    }
    
    console.log(`${sampleProducts.length} sample products added!`)
  }

  await db.close()
  console.log("Database setup complete!")
}

createProductsTable().catch(err => {
  console.error("Error:", err.message)
  process.exit(1)
})
