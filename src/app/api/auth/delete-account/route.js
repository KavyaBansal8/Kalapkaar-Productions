// src/app/api/auth/delete-account/route.js
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

export async function DELETE(request) {
  try {
    // Get the current session to verify the user is authorized
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }
    
    // Connect to the database
    await dbConnect();
    
    // Get userId from request body
    const { userId } = await request.json();
    
    // Verify the user is deleting their own account
    if (session.user.id !== userId) {
      return Response.json(
        { error: "You can only delete your own account" },
        { status: 403 }
      );
    }
    
    // Delete the user from the database
    const deletedUser = await User.findByIdAndDelete(userId);
    
    if (!deletedUser) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    
    return Response.json(
      { success: true, message: "Account deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting account:", error);
    
    return Response.json(
      { error: "Failed to delete account: " + error.message },
      { status: 500 }
    );
  }
}