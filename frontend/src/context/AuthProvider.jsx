// **********************************************************
// hierank/frontend/src/context/AuthProvider.jsx
// **********************************************************
import React, { useState, useEffect } from 'react'; 
import axios from 'axios';
import { AuthContext } from './AuthContext'; // Context को इंपोर्ट करें

// Base URL (Backend पोर्ट 5000)
const API_URL = 'http://localhost:5000/api/auth'; 

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load user/token from localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const fullUser = JSON.parse(storedUser);
            setUser(fullUser);
            // Authentication header सेट करें
            axios.defaults.headers.common['Authorization'] = `Bearer ${fullUser.token}`;
        }
        setLoading(false);
    }, []);

    // Login Function
    const login = async (portalId, password) => {
        try {
            const response = await axios.post(`${API_URL}/login`, { 
                portal_id: portalId.toUpperCase(), 
                password 
            });

            const { user: userData, token } = response.data;
            const fullUser = { ...userData, token }; 

            setUser(fullUser);
            localStorage.setItem('user', JSON.stringify(fullUser));
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            return fullUser;
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Login failed due to network or server error.';
            throw errorMessage;
        }
    };

    // Logout Function
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
    };

    // Context Value
    const value = {
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children} 
            {loading && <div className="min-h-screen flex items-center justify-center text-xl">Loading Application State...</div>}
        </AuthContext.Provider>
    );
};