import { Request, Response } from "express";
import { user } from "../models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const generateToken = (userId: string) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET as string , { expiresIn: "1h" });
};


export const handleSignup = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "username or password required" });
    }

    const existingUser = await user.findOne({ username });

    if (existingUser) {
      return res.status(400).json({ message: "user already exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await user.create({
      username,
      password: hashedPassword,
    });

    const token = generateToken(newUser._id.toString());

    return res.status(201).json({
      message: "user created",
      user_id: newUser._id.toString(),
      token,
    });

  } catch {
    return res.status(500).json({ message: "server error" });
  }
};

// LOGIN
export const handleLogin = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "username and password required" });
    }

    const findUser = await user.findOne({ username });

    if (!findUser) {
      return res.status(400).json({ message: "user not found" });
    }

    const isMatch = await bcrypt.compare(password, findUser.password);

    if (!isMatch) {
      return res.status(400).json({ message: "wrong password" });
    }

    const token = generateToken(findUser._id.toString());

    return res.status(200).json({
      message: "login successful",
      token,
    });

  } catch {
    return res.status(500).json({ message: "server error" });
  }
};