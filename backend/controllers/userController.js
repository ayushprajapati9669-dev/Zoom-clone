
import bcrypt from "bcrypt";
import crypto from "crypto";
import { User } from "../models/userModel.js";
import { STATUS_CODES } from "http";

// Register Controller
export const registerController = async (req, res) => {
      try {
            const { name, userName, password } = req.body;
            // Validate input
            if (!name || !userName || !password) {
                  return res.status(400).json({
                        success: false,
                        message: "All fields are required",
                  });
            }
            if (password.length < 8) {
                  return res.status(400).json({
                        success: false,
                        message: "password must be greater than equal to 8 character"
                  })
            }
            // Check if user already exists
            const existingUser = await User.findOne({ userName });

            if (existingUser) {
                  return res.status(409).json({
                        success: false,
                        message: "Username already exists",
                  });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Create new user
            const user = await User.create({
                  name,
                  userName,
                  password: hashedPassword,
            });

            return res.status(201).json({
                  success: true,
                  message: "User registered successfully",
                  user: {
                        id: user._id,
                        name: user.name,
                        userName: user.userName,
                  },
            });
      } catch (error) {
            // Handle duplicate username race condition
            if (error.code === 11000) {
                  return res.status(409).json({
                        message: "Username already exists",
                  });
            }

            return res.status(500).json({
                  message: "Internal server error",
            });
      }
};

// Login Controller
export const loginController = async (req, res) => {
      try {
            const { userName, password } = req.body;

            if (!userName || !password) {
                  return res.status(400).json({
                        success: false,
                        message: "Username and password are required",
                  });
            }
            if (password.length < 8) {
                  return res.status(400).json({
                        success: false,
                        message: "password must be greater than equal to 8"
                  })
            }
            // Find user
            const user = await User.findOne({ userName });

            if (!user) {
                  return res.status(401).json({
                        message: "Invalid username or password",
                  });
            }

            // Compare entered password with hashed password
            const isPasswordValid = await bcrypt.compare(
                  password,
                  user.password
            );

            if (!isPasswordValid) {
                  return res.status(401).json({
                        success: false,
                        message: "Invalid username or password",
                  });
            }

            // Generate token using crypto
            const token = crypto.randomBytes(32).toString("hex");

            // Store token in database
            user.token = token;
            await user.save();

            return res.status(200).json({
                  success: true,
                  message: "Login successful",
                  token,
                  user: {
                        id: user._id,
                        name: user.name,
                        userName: user.userName,
                  },
            });
      } catch (error) {
            return res.status(500).json({
                  message: "Internal server error",
            });
      }
};
