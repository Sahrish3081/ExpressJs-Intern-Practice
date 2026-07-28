import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import { abductionsData } from './abductionsData.js'
import { vinyl } from './data.js'


console.log(vinyl);
async function seedTable(){
    const db=await open({
        filename:path.join('database.db'),
        driver:sqlite3.Database
    })

    try{
       await db.exec("BEGIN")
       for(const {  title, artist,price,image,year, genre,stock} of vinyl){
        await db.run(
`
INSERT INTO products
(title, artist, price, image, year, genre, stock)
VALUES (?, ?, ?, ?, ?, ?, ?)
`,
[
    title,
    artist,
    price,
    image,
    year,
    genre,
    stock
])

    
       }
        await db.exec('COMMIT')
    console.log('All records inserted')
    } 
    catch(err){
      await db.exec('ROLLBACK')
      console.log('Error inserting data', err.message)
    }
    finally{
    await db.close()
    console.log('connection closed')
    }
/*  
//  its location details data from abductionData file 
    try{

         await db.exec('BEGIN TRANSACTION')

         for(const {location, details} of abductionsData)
            await db.run(
        `
        INSERT INTO abductions (location, details)
        VALUES (?, ?)`,
        [location, details]
        )
 
     await db.exec('COMMIT')
    console.log('All records inserted')
    }
    catch(err){
            await db.exec('ROLLBACK')
             console.log('Error inserting data', err.message)
    }
    finally {

    await db.close()
    console.log('connection closed')

  }
    */
}
seedTable();