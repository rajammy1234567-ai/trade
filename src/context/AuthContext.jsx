import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const refreshUser = async () => {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const res = await api.get('/auth/me');
                setUser(res.data.data.user);
            }
        } catch (err) {
            localStorage.removeItem('token');
            setUser(null);
        }
    };

    useEffect(() => {
        const checkLoggedIn = async () => {
            await refreshUser();
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const res = await api.post('/auth/login', { email, password });
            const { token, data } = res.data;
            localStorage.setItem('token', token);
            setUser(data.user);
            return { success: true };
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            return { success: false, message: err.response?.data?.message || 'Login failed' };
        } finally {
            setLoading(false);
        }
    };

    const signup = async (userData) => {
        setLoading(true);
        try {
            const res = await api.post('/auth/signup', userData);
            const { token, data } = res.data;
            localStorage.setItem('token', token);
            setUser(data.user);
            return { success: true };
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed');
            return { success: false, message: err.response?.data?.message || 'Signup failed' };
        } finally {
            setLoading(false);
        }
    };
    
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, error, login, signup, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
