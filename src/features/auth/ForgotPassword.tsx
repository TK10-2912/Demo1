import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, Input, Button, Typography, message, Card } from 'antd';
import { MailOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const forgotPasswordSchema = z.object({
    email: z.string().email('Invalid email address'),
});

type ForgotPasswordInputs = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const { control, handleSubmit, formState: { errors } } = useForm<ForgotPasswordInputs>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: '',
        },
    });

    const onSubmit = async (data: ForgotPasswordInputs) => {
        setLoading(true);
        try {
            // Simulate API Call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log('Reset password for:', data.email);
            setSuccess(true);
            message.success('Reset link sent to your email!');
        } catch (err) {
            console.error(err);
            message.error('Failed to send reset link.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center w-full min-h-screen bg-gray-50 p-4">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <Card className="shadow-lg rounded-xl border-gray-200">
                    <div className="mb-6">
                        <Link to="/auth/login" className="flex items-center text-gray-500 hover:text-blue-600 transition-colors">
                            <ArrowLeftOutlined className="mr-2" /> Back to Login
                        </Link>
                    </div>

                    <div className="text-center mb-8">
                        <Title level={3}>Reset Password</Title>
                        <Text type="secondary">Enter your email to receive a reset link.</Text>
                    </div>

                    {success ? (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-center py-6"
                        >
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 text-2xl">
                                <MailOutlined />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Check your email</h3>
                            <p className="text-gray-500 mb-6">We have sent a password reset link to your email address.</p>
                            <Button
                                type="default"
                                onClick={() => setSuccess(false)}
                            >
                                Resend Link
                            </Button>
                        </motion.div>
                    ) : (
                        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
                            <Form.Item
                                label="Email Address"
                                validateStatus={errors.email ? 'error' : ''}
                                help={errors.email?.message}
                                className="mb-8"
                            >
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            {...field}
                                            prefix={<MailOutlined className="text-gray-400" />}
                                            placeholder="Enter your email"
                                            size="large"
                                            className="h-12"
                                        />
                                    )}
                                />
                            </Form.Item>

                            <Button
                                type="primary"
                                htmlType="submit"
                                size="large"
                                block
                                loading={loading}
                                className="bg-blue-600 hover:bg-blue-700 h-12 font-medium"
                            >
                                Send Reset Link
                            </Button>
                        </Form>
                    )}
                </Card>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
