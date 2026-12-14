// src/app/api/auth/register/route.js
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";
import { hash } from "bcryptjs";

export async function POST(request) {
  try {
    console.log("Connecting to database...");
    await dbConnect();
    console.log("Database connected, processing request...");

    const body = await request.json();
    console.log("Request body:", body);
    const { name, email, password, authType = "credentials" } = body;

    // Basic validation
    if (!name || !email || !password) {
      return Response.json(
        { error: "Name, email and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log("User already exists:", email);
      return Response.json(
        { error: "An account with this email already exists. Please sign in instead." },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 10);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      authType,
    });

    console.log("User created:", user.email);

    return Response.json(
      { success: true, message: "User registered successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return Response.json(
      { error: "Failed to register user: " + error.message },
      { status: 500 }
    );
  }
}