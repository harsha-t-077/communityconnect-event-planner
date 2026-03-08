import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Dynamic API URL for easier debugging on different networks
const API_BASE_URL = "https://communityconnect-event-planner.onrender.com/api/auth";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            fetchUser();
        } else {
            setLoading(false);
        }
    }, [token]);

    const fetchUser = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/user`);
            setUser(res.data);
        } catch (err) {
            console.error('Failed to fetch user:', err.message);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/login`, { email, password });
            localStorage.setItem('token', res.data.token);
            setToken(res.data.token);
            setUser(res.data.user);
            return res.data;
        } catch (err) {
            console.error('Login Axios Error:', err.message);
            throw err;
        }
    };

    const register = async (name, email, password) => {
        try {
            console.log('Attempting registration at:', `${API_BASE_URL}/register`);
            const res = await axios.post(`${API_BASE_URL}/register`, { name, email, password });
            localStorage.setItem('token', res.data.token);
            setToken(res.data.token);
            setUser(res.data.user);
            return res.data;
        } catch (err) {
            console.error('Registration Axios Error:', err.message);
            if (err.response) {
                console.error('Data:', err.response.data);
                console.error('Status:', err.response.status);
            }
            throw err;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        delete axios.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, token }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
