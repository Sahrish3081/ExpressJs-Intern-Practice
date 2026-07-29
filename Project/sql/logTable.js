import { getDBConnection } from "../config/db.js";

async function logTable() {

    const db = await getDBConnection();

    try {

      const users = await db.all(`
    SELECT
        id,
        username,
        email,
        substr(password, 1, 20) || '...' AS password,
        created_at
    FROM users
    ORDER BY id;
`);

        console.table(users);

    } catch (error) {

        console.error("Error:", error.message);

    } finally {

        await db.close();

    }

}

logTable();