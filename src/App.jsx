import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Leave from './pages/Leave';
import Attendance from './pages/Attendance';
import Payroll from './pages/Payroll';
import Profile from './pages/Profile';

/**
 * PrivateRoute - redirects to /login if not authenticated
 */
const PrivateRoute = ({ children }) => {
    const { isAuthenticated } = useSelector((state) => state.auth);
    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

/**
 * Main App with React Router v6
 */
function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public route */}
                <Route path="/login" element={<Login />} />

                {/* Protected routes */}
                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute>
                            <Layout><Dashboard /></Layout>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/leave"
                    element={
                        <PrivateRoute>
                            <Layout><Leave /></Layout>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/attendance"
                    element={
                        <PrivateRoute>
                            <Layout><Attendance /></Layout>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/payroll"
                    element={
                        <PrivateRoute>
                            <Layout><Payroll /></Layout>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/profile"
                    element={
                        <PrivateRoute>
                            <Layout><Profile /></Layout>
                        </PrivateRoute>
                    }
                />

                {/* Default redirect */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
