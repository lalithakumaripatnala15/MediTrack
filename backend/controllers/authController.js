import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const usersFilePath = path.join(
  __dirname,
  "../data/users.json"
);

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // Read users.json
    const data = await readFile(
      usersFilePath,
      "utf-8"
    );

    const users = JSON.parse(data);

    // Find matching user
    const user = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    // Invalid login
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Successful login
    return res.status(200).json({
      success: true,
      message: "Login successful",

      data: {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message
    });
  }
};