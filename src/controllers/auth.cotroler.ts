import { Request, Response } from "express";

import User from "../models/item";

import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";
import { checkRole } from "../middlewares/auth.middlewarerole";
import { Params } from "zod/v4/core";
interface AuthRequest extends Request {
    user?: any;
}

// =========================
// Register
// =========================

export const register = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const { email, password ,role} = req.body;

    // نفحص علشان لو مش حط إيميل أو باسورد
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "please enter your email and password" });
    }

    // Check unique
    // ندور هل الإيميل موجود قبل كده ولا لأ
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return res.status(400).json({
        message: "user already exists",
      });
    }

    // تشفير الباسورد
    const hashingPassword = await bcrypt.hash(password, 10);

    // إنشاء User جديد في قاعدة البيانات
    const user = await User.create({
      email,
      password: hashingPassword,
      role:role||"user"
    });

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error Registering user:", error);

    return res.status(500).json({
      message: "internal server error",
    });
  }
};

// =========================
// Login
// =========================

export const loginuser = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const { email, password } = req.body;

    // نفحص علشان لو مش حط إيميل أو باسورد
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "please enter your email and password" });
    }

    // ندور على الإيميل بتاعه في قاعدة البيانات
    const user = await User.findOne({ email });

    // لو المستخدم مش موجود
    if (!user) {
      return res.status(400).json({
        message: "invalid email or password",
      });
    }

    // نتأكد إن الباسورد اللي المستخدم كتبه
    // مطابق للباسورد المشفر الموجود في قاعدة البيانات
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    // لو الباسورد غلط
    if (!isMatch) {
      return res.status(400).json({
        message: "invalid email or password",
      });
    }

    // إنشاء JWT Token
    const token = jwt.sign(
      {
        userId: user._id,role:user.role
      },
      process.env.SecretToken || "qaswedfr",
      {
        expiresIn: "1h",
      }
    );

    // Login ناجح
    return res.status(200).json({
      message: "login is successful",
      token,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error logging in user:", error);

    return res.status(500).json({
      message: "internal server error",
    });
  }
};
 export const getuser=async(req: AuthRequest,res:Response):Promise<any>=>{
try{
const user=await User.findById( req.user.userId).select("-password");
if(!user){

  res.status(401).json({message:"user not foud"});
}
res.status(200).json({user});

}
catch(eror){

  console.error("Error getting user")
  res.status(500).json({message:"iternal server eror"});
}
}

