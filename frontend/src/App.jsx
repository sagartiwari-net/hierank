import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
// ... बाकी imports

// Placeholder Components (as defined previously)
const Dashboard = () => {
    const { user, logout } = useAuth();
    return (
        <div className="p-8">
            <h1 className="text-4xl font-bold">Welcome to HBCP, {user.name}!</h1>
            <p className="text-lg mt-2">Your Role: <span className="font-semibold text-indigo-600">{user.role}</span></p>
            <button 
                onClick={logout} 
                className="mt-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
            >
                Logout
            </button>
            <div className="mt-8 border p-4">
                <h2>Protected Content</h2>
            </div>
        </div>
    );
};
const Unauthorized = () => (
    <div className="text-center p-10">
        <h1 className="text-3xl font-bold text-red-600">403 - Unauthorized Access</h1>
        <p className="mt-4">You do not have permission to view this page.</p>
    </div>
);


function App() {
    const { loading } = useAuth(); // AuthContext से loading state लें

    // यदि Auth Context अभी भी data लोड कर रहा है, तो एक सरल UI दिखाएँ
    if (loading) {
        return <div className="min-h-screen flex items-center justify-center text-2xl">Loading Application...</div>;
    }

    // All 8 Tiers
    const ALL_ROLES = ['Student', 'CR', 'Normal Teacher', 'HOD/Main Teacher', 'Principal', 'Chairman', 'Admin (IT)', 'Master Admin'];

    return (
        <Routes>
            {/* Public Route - Login Page */}
            <Route path="/" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Protected Routes (Requires Authentication) */}
            <Route element={<ProtectedRoute allowedRoles={ALL_ROLES} />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route element={<ProtectedRoute allowedRoles={['Master Admin', 'Admin (IT)', 'Chairman']} />}>
                    <Route path="/admin/users" element={<h1 className='p-8 text-2xl'>User Management Panel</h1>} />
                </Route>
            </Route>

            {/* Catch all (404 Page) */}
            <Route path="*" element={
                <div className="text-center p-10">
                    <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
                </div>
            } />
        </Routes>
    );
}

export default App;