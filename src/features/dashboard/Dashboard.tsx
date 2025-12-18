import React from 'react';
import { Card, Row, Col, Statistic, Table, Tag } from 'antd';
import { UserOutlined, BookOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', tasks: 4 },
    { name: 'Feb', tasks: 3 },
    { name: 'Mar', tasks: 2 },
    { name: 'Apr', tasks: 6 },
    { name: 'May', tasks: 8 },
    { name: 'Jun', tasks: 5 },
];

const columns = [
    {
        title: 'Task',
        dataIndex: 'task',
        key: 'task',
    },
    {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: (status: string) => {
            let color = status === 'Completed' ? 'green' : status === 'In Progress' ? 'blue' : 'volcano';
            return (
                <Tag color={color} key={status}>
                    {status.toUpperCase()}
                </Tag>
            );
        },
    },
    {
        title: 'Due Date',
        dataIndex: 'dueDate',
        key: 'dueDate',
    },
];

const dataSource = [
    {
        key: '1',
        task: 'Literature Review',
        status: 'Completed',
        dueDate: '2023-10-15',
    },
    {
        key: '2',
        task: 'Methodology Draft',
        status: 'In Progress',
        dueDate: '2023-11-01',
    },
    {
        key: '3',
        task: 'Data Collection',
        status: 'Pending',
        dueDate: '2023-11-20',
    },
];

const Dashboard: React.FC = () => {
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

            <Row gutter={[16, 16]} className="mb-8">
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="Total Tasks"
                            value={12}
                            prefix={<BookOutlined />}
                            valueStyle={{ color: '#3f8600' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="In Progress"
                            value={5}
                            prefix={<ClockCircleOutlined />}
                            valueStyle={{ color: '#1677ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="Completed"
                            value={7}
                            prefix={<CheckCircleOutlined />}
                            valueStyle={{ color: '#cf1322' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm">
                        <Statistic
                            title="Days Remaining"
                            value={45}
                            prefix={<UserOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={16}>
                    <Card title="Productivity Growth" bordered={false} className="shadow-sm h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={data}
                                margin={{
                                    top: 5,
                                    right: 30,
                                    left: 20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="tasks" fill="#1677ff" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Recent Tasks" bordered={false} className="shadow-sm h-[400px] overflow-auto">
                        <Table dataSource={dataSource} columns={columns} pagination={false} size="small" />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
