// **********************************************************
// hierank/frontend/src/context/AuthContext.jsx
// **********************************************************
import React, { createContext, useContext } from 'react'; 
// AuthProvider का लॉजिक इस फाइल से हटा दिया गया है

// 1. Context Create करें
export const AuthContext = createContext(); // इसे भी export करें

// 2. Custom Hook (Functional Declaration)
export function useAuth() {
    return useContext(AuthContext);
}