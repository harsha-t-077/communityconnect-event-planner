import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateEvent from './pages/CreateEvent';
import BrowseEvents from './pages/BrowseEvents';
import EventDetails from './pages/EventDetails';
import MyEvents from './pages/MyEvents';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex justify-center items-center h-screen text-primary-600 font-bold">Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    return children;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-slate-50">
                    <Navbar />
                    <main className="pb-12">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/browse" element={<BrowseEvents />} />
                            <Route path="/events/:id" element={<EventDetails />} />
                            <Route path="/events/create" element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} />
                            <Route path="/events/edit/:id" element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} />
                            <Route path="/events/mine" element={<ProtectedRoute><MyEvents /></ProtectedRoute>} />
                        </Routes>
                    </main>
                    <Toaster position="bottom-right" />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
