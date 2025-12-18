import React, { useState } from 'react';
import { Layout, Menu, Button, theme, Dropdown, Avatar, Space } from 'antd';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    DashboardOutlined,
    UserOutlined,
    FileTextOutlined,
    LogoutOutlined,
    SettingOutlined
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/store';
import { logout } from '@/features/auth/auth.slice';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/auth/login');
    };

    const userMenu = {
        items: [
            {
                key: 'profile',
                label: 'Profile',
                icon: <UserOutlined />,
                onClick: () => navigate('/profile'),
            },
            {
                key: 'settings',
                label: 'Settings',
                icon: <SettingOutlined />,
            },
            {
                type: 'divider',
            } as any,
            {
                key: 'logout',
                label: 'Logout',
                icon: <LogoutOutlined />,
                danger: true,
                onClick: handleLogout,
            },
        ],
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} width={250} style={{
                overflow: 'auto',
                height: '100vh',
                position: 'sticky',
                top: 0,
                left: 0,
            }}>
                <div className="demo-logo-vertical h-16 flex items-center justify-center m-0">
                    <div className="text-white font-bold text-lg truncate px-4">
                        {collapsed ? 'GTS' : 'Graduation Thesis'}
                    </div>
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={[
                        {
                            key: '/dashboard',
                            icon: <DashboardOutlined />,
                            label: <Link to="/dashboard">Dashboard</Link>,
                        },
                        {
                            key: '/thesis',
                            icon: <FileTextOutlined />,
                            label: <Link to="/thesis">My Thesis</Link>,
                        },
                        {
                            key: 'divider',
                            type: 'divider',
                        },
                        {
                            key: '/profile',
                            icon: <UserOutlined />,
                            label: <Link to="/profile">Profile</Link>,
                        },
                    ]}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: '0 24px', background: colorBgContainer }} className="flex items-center justify-between sticky top-0 z-10 shadow-sm transition-all">
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            fontSize: '16px',
                            width: 64,
                            height: 64,
                            marginLeft: -24
                        }}
                    />

                    <div className="flex items-center">
                        <Dropdown menu={userMenu} placement="bottomRight" arrow>
                            <Space className="cursor-pointer hover:bg-gray-50 px-3 py-1 rounded-lg transition-colors">
                                <Avatar style={{ backgroundColor: '#1677ff' }} icon={<UserOutlined />} />
                                <span className="font-medium hidden md:inline-block">{user?.name || 'User'}</span>
                            </Space>
                        </Dropdown>
                    </div>
                </Header>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 0,
                        minHeight: 280,
                        overflow: 'initial'
                    }}
                >
                    <div
                        style={{
                            padding: 24,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                            maxWidth: 1600,
                            margin: '0 auto',
                            minHeight: 'calc(100vh - 112px)'
                        }}
                    >
                        <Outlet />
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
