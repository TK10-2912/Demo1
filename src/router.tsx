import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import Login from '@/features/auth/Login';
import ForgotPassword from '@/features/auth/ForgotPassword';
import Dashboard from '@/features/dashboard/Dashboard';

// Placeholder components
const Unauthorized = () => <div>403 Unauthorized</div>;
const NotFound = () => <div>404 Not Found</div>;

export const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectedRoute />,
        children: [
            {
                path: '/',
                element: <MainLayout />,
                children: [
                    {
                        path: '/',
                        element: <Navigate to="/dashboard" replace />,
                    },
                    {
                        path: 'dashboard',
                        element: <Dashboard />,
                    },
                    {
                        path: 'thesis',
                        element: <ProtectedRoute allowedRoles={['student']} />,
                        children: [
                            {
                                path: '',
                                element: <div>My Thesis (Student Only)</div>,
                            }
                        ]
                    },
                    {
                        path: 'admin',
                        element: <ProtectedRoute allowedRoles={['admin']} />,
                        children: [
                            {
                                path: 'users',
                                element: <div>User Management (Admin Only)</div>,
                            }
                        ]
                    },
                    {
                        path: 'profile',
                        element: <div>User Profile</div>,
                    },
                ],
            },
        ],
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
            {
                path: 'login',
                element: <Login />,
            },
            {
                path: 'forgot-password',
                element: <ForgotPassword />,
            },
            {
                path: 'register',
                element: <div>Register Form</div>,
            },
        ],
    },
    {
        path: '/unauthorized',
        element: <Unauthorized />,
    },
    {
        path: '*',
        element: <NotFound />,
    },
]);
