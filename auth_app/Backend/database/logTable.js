import { getDBConnection } from '../config/db.js'

async function logTable() {
  const db = await getDBConnection()

  const tableName = 'users'

  try { 

    const table = await db.all(`SELECT * FROM ${tableName}`)
    console.table(table)

  } catch (err) {

    console.error('Error fetching table:', err.message)

  } finally {

  console.log("Account created successfully.");


  }

await db.close()
}


logTable()
