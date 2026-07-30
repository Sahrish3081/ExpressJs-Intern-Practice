import path from "node:path";
import { fileURLToPath } from "node:url";

// Create __filename and __dirname (ES Modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to the HTML folder
const htmlPath = path.join(__dirname, "..", "public", "html");

// Home Page
export function homePage(req, res) {
    res.sendFile(path.join(htmlPath, "index.html"));
}

// Signup Page
export function signupPage(req, res) {
    res.sendFile(path.join(htmlPath, "signup.html"));
}

// Login Page
export function loginPage(req, res) {
    res.sendFile(path.join(htmlPath, "login.html"));
}

// Dashboard Page
export function dashboardPage(req, res) {
    res.sendFile(path.join(htmlPath, "dashboard.html"));
}