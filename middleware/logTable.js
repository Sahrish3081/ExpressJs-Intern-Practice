
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "node:path";

async function viewAllProducts() {
  // Open a connection to the SQLite database
  const db = await open({
    filename: path.join("database.db"),
    driver: sqlite3.Database,
  });

  try {
    // Retrieve all records from the products table
    const products = await db.all(`
      SELECT *
      FROM products
    `);

    // Display only the required fields in a clean table
    const itemsToDisplay = products.map(
      ({ title, artist, price, image, year, genre, stock }) => ({
        title,
        artist,
        price,
        image,
        year,
        genre,
        stock,
      })
    );

    console.table(itemsToDisplay);
    console.log(`Total Products: ${products.length}`);
  } catch (err) {
    console.error("Error fetching products:", err.message);
  } finally {
    // Always close the database connection
    await db.close();
    console.log("Database connection closed.");
  }
}

viewAllProducts();

// import sqlite3 from 'sqlite3'
// import { open } from 'sqlite'
// import path from 'node:path'


// export async function viewAllProducts() {
//   const db = await open({
//     filename: path.join('database.db'), 
//     driver: sqlite3.Database
//   });



//   try {
//     const abductions = await db.all('SELECT * FROM abductions')
//     // const itemsToDisplay = abductions.map(({location, details}) => {
//     //   return {location, details: details.substring(0, 50)}
//     // })
//     const itemsToDisplay = abductions.map(({title, artist,price,image,year, genre,stock}) => {
//       return {title, artist,price,image,year, genre,stock}
//     })
//     console.table(itemsToDisplay) 
//   } catch (err) {
//     console.error('Error fetching products:', err.message)
//   } finally {
//     await db.close()
//   }

// //   try {
// //     const products = await db.all('SELECT * FROM products')
// //     console.table(products) 
// //   } catch (err) {
// //     console.error('Error fetching products:', err.message)
// //   } finally {
// //     await db.close()
// //   }
// }

// viewAllProducts()