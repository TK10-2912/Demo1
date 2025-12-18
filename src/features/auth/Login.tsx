
import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, Input, Button, Typography, Alert, message, Divider } from 'antd';
import { useGoogleLogin } from '@react-oauth/google';
import { UserOutlined, LockOutlined, GoogleOutlined, FacebookFilled } from '@ant-design/icons';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store';
import { loginUser, socialLoginUser } from '@/features/auth/auth.slice';
import loginBg from '@/assets/login-bg.png';

const { Title, Text } = Typography;

// Define Zod Schema
const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { loading, error: authError, isAuthenticated } = useAppSelector((state) => state.auth);

    // React Hook Form setup
    const { control, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    useEffect(() => {
        if (isAuthenticated) {
            const from = (location.state as any)?.from?.pathname || '/dashboard';
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, location]);

    const onSubmit = async (data: LoginFormInputs) => {
        try {
            await dispatch(loginUser({ email: data.email, password: data.password })).unwrap();
            message.success('Login successful!');
            // Navigation handled by useEffect based on isAuthenticated state
        } catch (err: any) {
            console.error('Login failed:', err);
            // Error displayed via authError in Redux state or local state if needed
        }
    };

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                await dispatch(socialLoginUser({
                    token: tokenResponse.access_token,
                    provider: 'google'
                })).unwrap();
                message.success('Google login successful!');
            } catch (err: any) {
                console.error('Google login failed:', err);
                // Error handled by Redux state
            }
        },
        onError: () => {
            message.error('Google login failed');
        }
    });

    const handleSocialLogin = (provider: string) => {
        if (provider === 'Google') {
            handleGoogleLogin();
        } else {
            message.info(`${provider} login is not implemented in this demo.`);
        }
    };

    return (
        <div className="flex w-full h-screen bg-white overflow-hidden">
            {/* Left Side - Image */}
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="hidden md:flex w-1/2 bg-blue-50 items-center justify-center relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-blue-900/10 z-10"></div>
                <img
                    src={loginBg}
                    alt="Thesis Management"
                    className="object-cover w-full h-full"
                />
                <div className="absolute bottom-10 left-10 z-20 text-white p-6 bg-black/30 backdrop-blur-md rounded-xl max-w-md">
                    <h2 className="text-3xl font-bold mb-2">Graduation Thesis Support</h2>
                    <p className="text-lg opacity-90">Streamline your academic journey with our comprehensive management tool.</p>
                </div>
            </motion.div>

            {/* Right Side - Form */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white overflow-y-auto"
            >
                <div className="w-full max-w-md space-y-8 my-auto">
                    <div className="text-center">
                        <Title level={2} className="!mb-2">Welcome Back</Title>
                        <Text type="secondary" className="text-lg">Please enter your details to sign in.</Text>
                    </div>

                    {authError && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                        >
                            <Alert message={authError} type="error" showIcon className="mb-4" />
                        </motion.div>
                    )}

                    <Form layout="vertical" onFinish={handleSubmit(onSubmit)} className="mt-8">
                        <Form.Item
                            label="Email"
                            validateStatus={errors.email ? 'error' : ''}
                            help={errors.email?.message}
                        >
                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        prefix={<UserOutlined className="text-gray-400" />}
                                        placeholder="admin@example.com"
                                        size="large"
                                        className="h-12"
                                    />
                                )}
                            />
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            validateStatus={errors.password ? 'error' : ''}
                            help={errors.password?.message}
                            className="mb-2"
                        >
                            <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                    <Input.Password
                                        {...field}
                                        prefix={<LockOutlined className="text-gray-400" />}
                                        placeholder="password"
                                        size="large"
                                        className="h-12"
                                    />
                                )}
                            />
                        </Form.Item>

                        <div className="flex justify-end mb-6">
                            <Link to="/auth/forgot-password" className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                                Forgot password?
                            </Link>
                        </div>

                        <Button
                            type="primary"
                            htmlType="submit"
                            size="large"
                            block
                            loading={loading}
                            className="bg-blue-600 hover:bg-blue-700 h-12 text-lg font-medium"
                        >
                            Sign in
                        </Button>
                    </Form>

                    <Divider plain className="text-gray-500">Or continue with</Divider>

                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            icon={<GoogleOutlined />}
                            size="large"
                            onClick={() => handleSocialLogin('Google')}
                            className="flex items-center justify-center h-12 font-medium"
                        >
                            Google
                        </Button>
                        <Button
                            icon={<FacebookFilled className="text-blue-600" />}
                            size="large"
                            onClick={() => handleSocialLogin('Facebook')}
                            className="flex items-center justify-center h-12 font-medium"
                        >
                            Facebook
                        </Button>
                    </div>

                    <div className="mt-8 text-center bg-gray-50 p-4 rounded-lg">
                        <Text type="secondary" className="block mb-2">Demo credentials:</Text>
                        <div className="text-xs text-gray-500 font-mono">
                            admin@example.com / password<br />
                            student@example.com / password
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
