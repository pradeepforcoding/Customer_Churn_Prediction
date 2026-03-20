import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Spin, Space, Typography, Badge, Divider } from 'antd';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';
import { getContractChurn, getMonthlyChargesDist } from '../utils/api';
import { motion } from 'framer-motion';

const { Title, Text, Paragraph } = Typography;

const EDAAnalytics = () => {
  const [loading, setLoading] = useState(true);
  const [contractData, setContractData] = useState([]);
  const [chargesData, setChargesData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contractRes, chargesRes] = await Promise.all([
          getContractChurn(),
          getMonthlyChargesDist()
        ]);
        setContractData(contractRes.data);
        setChargesData(chargesRes.data);
      } catch (err) {
        console.error("Failed to fetch EDA data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderInsight = (text) => (
    <div style={{ 
      marginTop: 16, 
      padding: '12px 16px', 
      backgroundColor: '#fffbe6', 
      borderLeft: '4px solid #ffe58f',
      borderRadius: '0 8px 8px 0',
      fontSize: '0.85rem'
    }}>
      <Space align="start">
        <Badge status="warning" />
        <Text italic>{text}</Text>
      </Space>
    </div>
  );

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

  if (loading) return <div style={{ textAlign: 'center', padding: 50 }}><Spin size="large" /></div>;

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ fontWeight: 800 }}>Exploratory Data Analysis</Title>
        <Text type="secondary">In-depth behavioral analysis of customer churn drivers</Text>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <motion.div variants={itemVariants}>
            <Card title="Churn by Contract Type" className="premium-card" borderless>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contractData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip contentStyle={{ borderRadius: 12 }} />
                    <Legend />
                    <Bar dataKey="Retained" fill="#4a90d9" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Churned" fill="#e63946" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {renderInsight("Month-to-month contracts account for 90% of all churn cases. Incentivizing long-term contracts is the most effective retention tool.")}
            </Card>
          </motion.div>
        </Col>

        <Col xs={24} lg={12}>
          <motion.div variants={itemVariants}>
            <Card title="Monthly Charges vs Churn" className="premium-card" borderless>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chargesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip contentStyle={{ borderRadius: 12 }} />
                    <Legend />
                    <Bar dataKey="Retained" fill="#2ecc71" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Churned" fill="#f39c12" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {renderInsight("Churn rate increases exponentially as monthly charges exceed $70. Customers in the $70-$100 range are 3x more likely to leave.")}
            </Card>
          </motion.div>
        </Col>

        <Col xs={24} lg={12}>
          <motion.div variants={itemVariants}>
            <Card title="Internet Service Distribution" className="premium-card" borderless>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Fiber optic', value: 3096, color: '#4a90d9' },
                        { name: 'DSL', value: 2416, color: '#1abc9c' },
                        { name: 'No service', value: 1520, color: '#95a5a6' },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      dataKey="value"
                    >
                      {[
                        { name: 'Fiber optic', value: 3096, color: '#4a90d9' },
                        { name: 'DSL', value: 2416, color: '#1abc9c' },
                        { name: 'No service', value: 1520, color: '#95a5a6' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {renderInsight("Fiber optic customers have the highest bills AND the highest churn rate (41%). This suggests service/price imbalance.")}
            </Card>
          </motion.div>
        </Col>

        <Col xs={24} lg={12}>
          <motion.div variants={itemVariants}>
            <Card title="Tenure Impact on Retention" className="premium-card" borderless>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[
                    { name: '0-12', rate: 45 },
                    { name: '13-24', rate: 28 },
                    { name: '25-36', rate: 20 },
                    { name: '37-48', rate: 15 },
                    { name: '49-60', rate: 10 },
                    { name: '61-72', rate: 5 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" label={{ value: 'Months', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Churn %', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#e63946" strokeWidth={3} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {renderInsight("The 'First Year Crisis': 45% of churn happens within the first 12 months. Early onboarding support is critical.")}
            </Card>
          </motion.div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default EDAAnalytics;
