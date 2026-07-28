import sqlite3 from 'sqlite3'
import express from 'express'
import { open } from 'sqlite'
import path from 'node:path'
 
async function getData(){
    const db = await open({
        filename:path.join('database.db'),
        driver:sqlite3.Database

    })
    try{
    
    const products = await db.all(`SELECT * FROM products`)
    console.log(products)
    // const abductions = await db.all(`SELECT * FROM abductions`)
    // console.log(abductions)
    /* pass query */
    const query = 'SELECT * FROM abductions WHERE location = ?'
    const params = ['Roswell']

    const abductions = await db.all(query, params)
    console.log(abductions)
    }
    catch(err){
        console.log(err)
    }
    finally{
    await db.close()
    console.log('connection closed')
    }
}
console.log("get data of product first ");
console.log("get data of location and its details");
getData();
