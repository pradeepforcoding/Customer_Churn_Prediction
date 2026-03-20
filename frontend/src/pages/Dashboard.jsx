import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Spin, message, Space, Button } from 'antd';
import { 
  TeamOutlined, 
  UserDeleteOutlined, 
  SafetyCertificateOutlined, 
  DollarCircleOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import StatCard from '../components/StatCard';
import { getStats, getContractChurn } from '../utils/api';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, chartRes] = await Promise.all([
        getStats(),
        getContractChurn()
      ]);
      setStats(statsRes.data);
      setChartData(chartRes.data);
    } catch (err) {
      message.error("Failed to fetch dashboard data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading && !stats) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
      <Spin size="large" tip="Loading Insights..." />
    </div>
  );

  // Mock trend data for the area chart
  const trendData = [
    { name: 'Jan', churn: 400 },
    { name: 'Feb', churn: 300 },
    { name: 'Mar', churn: 600 },
    { name: 'Apr', churn: 450 },
    { name: 'May', churn: 700 },
    { name: 'Jun', churn: 520 },
    { name: 'Jul', churn: 480 },
  ];

  const pieData = [
    { name: 'Retained', value: stats?.retained || 0, color: '#4a90d9' },
    { name: 'Churned', value: stats?.churned || 0, color: '#e63946' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 800 }}>Executive Overview</h1>
          <p style={{ color: '#8c8c8c', margin: 0 }}>Real-time customer metrics and churn analysis</p>
        </div>
        <Button icon={<ReloadOutlined />} onClick={fetchData}>Refresh Data</Button>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Total Customers" 
              value={stats?.total_customers?.toLocaleString()} 
              icon={<TeamOutlined />} 
              color="#4a90d9"
              trend="up"
              trendValue={2.4}
            />
          </motion.div>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Churn Rate" 
              value={stats?.churn_rate} 
              suffix="%"
              icon={<UserDeleteOutlined />} 
              color="#e63946"
              trend="down"
              trendValue={1.2}
            />
          </motion.div>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Avg Monthly Bill" 
              value={stats?.avg_bill_churned} 
              prefix="$"
              icon={<DollarCircleOutlined />} 
              color="#f39c12"
              trend="up"
              trendValue={4.5}
            />
          </motion.div>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Retention Score" 
              value={86} 
              suffix="/100"
              icon={<SafetyCertificateOutlined />} 
              color="#2ecc71"
              trend="up"
              trendValue={0.8}
            />
          </motion.div>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <motion.div variants={itemVariants}>
            <Card title="Churn Trend Analysis" className="premium-card" borderless>
              <div style={{ height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#e63946" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#e63946" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#8c8c8c'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#8c8c8c'}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="churn" 
                      stroke="#e63946" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorChurn)" 
                      animationBegin={500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </Col>
        <Col xs={24} lg={8}>
          <motion.div variants={itemVariants}>
            <Card title="Churn Distribution" className="premium-card" borderless>
              <div style={{ height: 350, display: 'flex', justifyContent: 'center' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Dashboard;
