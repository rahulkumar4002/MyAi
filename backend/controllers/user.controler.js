import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs";
import config from "../config.js";

import jwt from "jsonwebtoken";
//signup controller
export const signup = async (req, res) => {
    try {
        const { Firstname, Lastname, email, password } = req.body;

        // ✅ validation
        if (!Firstname || !Lastname || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // ✅ check existing user
        const user = await User.findOne({ email });   // ✅ small f + await

        if (user) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        //hasshing password before saving to database
        const hashPassword = await bcrypt.hash(password, 10); // ✅ await
        // ✅ create user

        const newUser = new User({
            Firstname,
            Lastname,
            email,
            password: hashPassword  // ✅ hashed password
        });

        await newUser.save();   // ✅ await

        return res.status(201).json({
            message: "User registered successfully ✅",
            user: newUser
        });

    } catch (error) {
        console.error("Signup Error:", error.message);
        return res.status(500).json({
            message: "Server error in signup",
            error: error.message
        });
    }
};

//login controller
export const login = async(req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }
   //jwt code 
 const token = jwt.sign(
  { id: user._id },
  config.JWT_USER_PASSWORD,
  { expiresIn: "1d" }   // ⏰ token valid for 1 day
)
const cookeiOptions = {
  expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day
  httpOnly: true, // ✅ cookie not accessible via client-side scripts
  secure : process.env.NODE_ENV === "production", // ✅ only send cookie over HTTPS in production
  sameSite : "Strict"
};
// npm i cookie-parser
res.cookie("jwt",token , cookeiOptions);
    return res.status(200).json({
      message: "Login successful",
      user ,
        token
    });

  } catch (error) {
    console.error("Login Error:", error.message);
    return res.status(500).json({
      message: "Server error in login",
      error: error.message
    });
  }
};

//
export const logout = (req, res) => {
    try {
        res.clearCookie("jwt");
        return res.status(200).json({
            message: "Logout successful"
        });
    } catch (error) {
        console.error("Logout Error:", error.message);
        return res.status(500).json({
            message: "Server error in logout",
            error: error.message
        });
    }
};
