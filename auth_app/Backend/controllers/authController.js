import bcrypt from "bcrypt";
import { getDBConnection } from "../config/db.js";

export async function signup(req, res) {

    try {

        // 1. Read data
        const { username, email, password } = req.body;

        // 2. Validate fields
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // 3. Database Connection
        const db = await getDBConnection();

        // 4. Check Existing Email
        const existingUser = await db.get(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        console.log("Email Received:", email);
        console.log("Existing User:", existingUser);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already exists."
            });
        }

        // 5. Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Insert User
        await db.run(
            `INSERT INTO users (username, email, password)
             VALUES (?, ?, ?)`,
            [username, email, hashedPassword]
        );

        // 7. Success Response
        return res.status(201).json({
            success: true,
            message: "Account created successfully."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}


export async function login(req, res) {

    try {
        // 1. Read Data
        const { email, password } = req.body;
     
        // 2. Validate Fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });
        }

        // 3. Database Connection
        const db = await getDBConnection();

        // 4. Check Email
        const user = await db.get(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        // 5. Email Not Found
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Account not found. Please sign up first."
            });
        }

        // 6. Compare Password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        // 7. Wrong Password
        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid password."
            });
        }

        // 8. Login Success
        return res.status(200).json({
            success: true,
            message: "Login successful."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}
