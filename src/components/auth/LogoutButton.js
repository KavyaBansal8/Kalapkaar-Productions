'use client';

import { signOut } from "next-auth/react";
import { useState } from "react";

export default function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    await signOut({ callbackUrl: '/auth/signin' });
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isLoading}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="inline-block py-2.5 px-5 rounded-3xl transition-all duration-300"
      style={{
        backgroundColor: isHovered ? 'rgba(219, 174, 103, 0.2)' : 'rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(219, 174, 103, 0.5)',
        color: "#DBAE67",
        fontWeight: "bold",
      }}
    >
      {isLoading ? 'Logging out...' : 'Logout'}
    </button>
  );
}
