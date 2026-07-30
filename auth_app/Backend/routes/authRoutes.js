import express from "express";
import { signup ,login} from "../controllers/authController.js";

const router = express.Router();

// Signup API
router.post("/signup", signup);
/* login api */
router.post("/login", login);


// Logout API
router.post("/logout", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Logout API Working"
    });
});

export default router;