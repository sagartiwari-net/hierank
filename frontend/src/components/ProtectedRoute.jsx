import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth(); // user और loading state लें

    if (loading) {
        // Loading state: Can show a spinner here
        return <div className="text-center p-8">Loading user data...</div>;
    }

    if (!user) {
        // User not logged in, redirect to login page
        return <Navigate to="/" replace />;
    }

    // RBAC Logic: Check if the user's role is allowed for this route
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // User is logged in but forbidden from this route
        return <Navigate to="/unauthorized" replace />;
    }

    // User is logged in and authorized, render the child routes/component
    return <Outlet />;
};

export default ProtectedRoute;