"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function DeleteAccountButton({ userId }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleDeleteRequest = () => {
    setShowConfirm(true);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
  };

  const confirmDelete = async () => {
    try {
      setIsLoading(true);

      // Call the API to delete the account
      const response = await fetch("/api/auth/delete-account", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to delete account");
      }

      // Sign out and redirect to sign-up page
      await signOut({ callbackUrl: "/auth/signup" });
    } catch (error) {
      console.error("Error deleting account:", error);
      alert(`Failed to delete account: ${error.message}`);
      setIsLoading(false);
      setShowConfirm(false);
    }
  };

  if (showConfirm) {
    return (
      <div
        className="mt-4 p-4 border border-red-500 rounded-md"
        style={{ backgroundColor: "rgba(220, 38, 38, 0.1)" }}
      >
        <p className="mb-3 text-sm" style={{ color: "#E6C78C" }}>
          Are you sure you want to delete your account? This action cannot be
          undone.
        </p>
        <div className="flex space-x-3 justify-center">
          <button
            onClick={cancelDelete}
            disabled={isLoading}
            className="py-2 px-4 rounded-md text-sm"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(219, 174, 103, 0.5)",
              color: "#DBAE67",
            }}
          >
            Cancel
          </button>
          <button
            onClick={confirmDelete}
            disabled={isLoading}
            className="py-2 px-4 rounded-md text-sm"
            style={{
              backgroundColor: "rgba(220, 38, 38, 0.2)",
              border: "1px solid rgba(220, 38, 38, 0.5)",
              color: "#FCA5A5",
            }}
          >
            {isLoading ? "Deleting..." : "Yes, Delete My Account"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleDeleteRequest}
      className="inline-block py-2.5 px-5 rounded-md transition-all duration-300 bg-opacity-10 hover:bg-opacity-20 hover:bg-amber-300 border border-amber-200 text-amber-200 hover:text-amber-900"
    >
      Delete Account
    </button>
  );
}
