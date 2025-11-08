import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { AuthProvider } from './context/AuthProvider';
import { BrowserRouter } from 'react-router-dom';
// Fix: Removed unnecessary div around BrowserRouter to prevent rendering issues

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Full application container. The min-h-screen class is crucial for height. */}
    <div className="min-h-screen bg-gray-100 font-sans">
        <BrowserRouter>
            {/* AuthProvider should wrap the entire App */}
            <AuthProvider> 
                <App />
            </AuthProvider>
        </BrowserRouter>
    </div>
  </React.StrictMode>,
);