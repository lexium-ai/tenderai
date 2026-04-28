"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// Mock User Data
export const mockUser = {
  id: "user_123",
  firstName: "John",
  lastName: "Doe",
  email: "john@doeelectrical.com.au",
  imageUrl: "https://ui-avatars.com/api/?name=John+Doe&background=B45309&color=fff",
};

export const mockOrg = {
  id: "org_456",
  name: "Doe Electrical Services",
  role: "admin",
};

interface AuthContextType {
  isLoaded: boolean;
  isSignedIn: boolean;
  user: typeof mockUser | null;
  org: typeof mockOrg | null;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isLoaded: false,
  isSignedIn: false,
  user: null,
  org: null,
  signOut: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isSignedIn, setIsSignedIn] = useState(true);

  // Simulating loading state for Clerk
  const [isLoaded, setIsLoaded] = useState(true);

  const signOut = () => {
    setIsSignedIn(false);
    // In a real app with Clerk:
    // window.location.href = "/";
  };

  return (
    <AuthContext.Provider
      value={{
        isLoaded,
        isSignedIn,
        user: isSignedIn ? mockUser : null,
        org: isSignedIn ? mockOrg : null,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
