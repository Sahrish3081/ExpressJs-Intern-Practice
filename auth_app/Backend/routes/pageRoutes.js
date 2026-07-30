import express from "express";

import {
    homePage,
    signupPage,
    loginPage,
    dashboardPage
} from "../controllers/pageController.js";

const router = express.Router();

router.get("/", homePage);

router.get("/signup", signupPage);

router.get("/login", loginPage);

router.get("/dashboard", dashboardPage);

export default router;