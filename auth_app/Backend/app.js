import express from "express";
import { createUsersTable } from "./database/schema.js";
import pageRoutes from "./routes/pageRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cors from 'cors';
const app = express();
const PORT = 8000;
app.use(cors({ origin: '*' })); 
// const cors = require('cors');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// HTML Routes
app.use("/", pageRoutes);

// API Routes
app.use("/api", authRoutes);

await createUsersTable();
// API 404
app.use("/api", (req, res) => {
    return res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});

// Page 404
app.use((req, res) => {
    return res.status(404).send("404 - Page Not Found");
});

app.listen(PORT, () => {
    console.log(`Server Running : http://localhost:${PORT}`);
});