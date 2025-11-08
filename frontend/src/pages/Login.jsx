import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [portalId, setPortalId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login, user } = useAuth();
    const navigate = useNavigate();

    // अगर यूजर पहले से लॉग इन है, तो डैशबोर्ड पर रीडायरेक्ट करें
    if (user) {
        navigate('/dashboard', { replace: true });
        return null; 
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(portalId, password);
            navigate('/dashboard'); 
        } catch (err) {
            setError(err || 'Login failed. Please check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        // Modern Full-Screen Container
        <div className="min-h-screen flex items-center justify-center 
                        bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
            
            {/* Login Card - Modern Look */}
            <div className="w-full max-w-md bg-white 
                            shadow-2xl rounded-xl p-8 transform transition duration-500 hover:scale-[1.01]">
                
                {/* Logo and Title Section */}
                <div className="text-center mb-8">
                    {/* Logo: Assumed path is /img/logo.png from public folder */}
                    <img 
                        src="/img/logo.png" 
                        alt="Hierank Business School Logo" 
                        className="h-10 mx-auto mb-4" 
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x40/5c6bc0/ffffff?text=Hierank+Logo"; }}
                    />
                    <h2 className="text-3xl font-extrabold text-gray-800">
                        HBCP Portal
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Educational Management System
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleSubmit}>
                    {/* Portal ID Field */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="portalId">
                            Portal ID (e.g., HBCP-MA-001)
                        </label>
                        <input
                            type="text"
                            id="portalId"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
                            value={portalId}
                            onChange={(e) => setPortalId(e.target.value)}
                            required
                        />
                    </div>
                    
                    {/* Password Field */}
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    {/* Submit Button */}
                    <div className="flex items-center justify-between">
                        <button
                            type="submit"
                            className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg 
                                       shadow-md hover:shadow-lg transition duration-300 transform hover:scale-[1.01]
                                       focus:outline-none focus:ring-4 focus:ring-indigo-300
                                       ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Sign In'}
                        </button>
                    </div>
                    <p className="mt-4 text-center text-xs text-gray-500">
                        © 2025 Hierank Business School. All rights reserved.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;