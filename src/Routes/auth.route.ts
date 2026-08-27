import express from "express";

import { register, loginuser } from "../controllers/auth.cotroler";

import { verifyToken } from "../middlewares/auth.middleware";

import { checkRole } from "../middlewares/auth.middlewarerole";
import {getuser} from "../controllers/auth.cotroler";

const router = express.Router();

// =========================
// Register
// =========================

router.post("/register", register);


// =========================
// Login
// =========================

router.post("/login", loginuser);


// =========================
// Profile
// محمي بالـ JWT
// =========================

router.get(
    "/profile",
    verifyToken,
    (req, res) => {

        res.json({
            message: "You are authenticated!",
            user: (req as any).user
        });

    }
);


// =========================
// Admin
// محمي بالـ JWT + Role
// =========================

router.get(
    "/admin",
    verifyToken,
    checkRole(["admin"]),
    (req, res) => {

        res.json({
            message: "admin route hello"
        });

    }
);
router.get("/me",verifyToken, getuser)


export default router;