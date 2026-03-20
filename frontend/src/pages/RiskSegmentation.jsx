import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Spin, Space, Typography, Badge, Progress, Button, List, Divider } from 'antd';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { getRiskSegmentation } from '../utils/api';
import { motion } from 'framer-motion';
import { 
  ThunderboltOutlined, 
  MailOutlined, 
  PhoneOutlined, 
  SafetyCertificateOutlined,
  WarningOutlined,
  StopOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const RiskSegmentation = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    console.log("RiskSegmentation mounted");
    const fetchData = async () => {
      try {
        const res = await getRiskSegmentation();
        console.log("RiskSegmentation data received:", res.data);
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else {
          console.error("RiskSegmentation data is not an array:", res.data);
        }
      } catch (err) {
        console.error("Failed to fetch risk data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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

  if (loading) return <div style={{ textAlign: 'center', padding: 50 }}><Spin size="large" tip="Analyzing Risk Segments..." /></div>;

  if (!data || data.length === 0) {
    return (
      <Card title="Customer Risk Segmentation" className="premium-card" borderless>
        <div style={{ textAlign: 'center', padding: 50 }}>No segmentation data available.</div>
      </Card>
    );
  }

  const total = data.reduce((acc, curr) => acc + (curr.value || 0), 0);

  const getRecommendations = (segment) => {
    switch (segment) {
      case 'High Risk':
        return [
          { icon: <PhoneOutlined />, text: "Direct call from Retention Team", color: "#e63946" },
          { icon: <ThunderboltOutlined />, text: "Apply 25% Loyalty Discount", color: "#e63946" },
          { icon: <StopOutlined />, text: "Review Technical Support Logs", color: "#e63946" },
        ];
      case 'Medium Risk':
        return [
          { icon: <MailOutlined />, text: "Send Survey with $10 Coupon", color: "#f39c12" },
          { icon: <SafetyCertificateOutlined />, text: "Free Service Health Check", color: "#f39c12" },
        ];
      case 'Low Risk':
        return [
          { icon: <Badge status="success" />, text: "Enroll in Referral Rewards", color: "#2ecc71" },
          { icon: <SafetyCertificateOutlined />, text: "Maintain Excellence Program", color: "#2ecc71" },
        ];
      default:
        return [];
    }
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ fontWeight: 800 }}>Customer Risk Segmentation</Title>
        <Text type="secondary">AI-driven classification for targeted retention strategies</Text>
      </div>

      <Row gutter={[24, 24]}>
        {data.map((segment) => (
          <Col xs={24} lg={8} key={segment.name}>
            <motion.div variants={itemVariants}>
              <Card 
                className="premium-card" 
                borderless 
                style={{ borderTop: `6px solid ${segment.color}`, height: '100%', display: 'flex', flexDirection: 'column' }}
                title={
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Space>
                      <Badge color={segment.color} />
                      <span style={{ fontWeight: 700 }}>{segment.name}</span>
                    </Space>
                    <Text type="secondary" style={{ fontSize: '12px' }}>{Math.round((segment.value / total) * 100)}% of Base</Text>
                  </Space>
                }
              >
                <div style={{ textAlign: 'center', marginBottom: 16 }}>
                  <Title level={2} style={{ margin: 0, color: segment.color }}>{segment.value.toLocaleString()}</Title>
                  <Text type="secondary">Affected Customers</Text>
                </div>
                
                <div style={{ background: 'rgba(0,0,0,0.02)', padding: '12px', borderRadius: '8px', marginBottom: 16 }}>
                  <Text italic style={{ fontSize: '0.85rem', display: 'block', lineHeight: 1.4 }}>
                    "{segment.insight || "No specific insight available for this segment."}"
                  </Text>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <Text strong style={{ display: 'block', marginBottom: 8, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Top Risk Drivers:</Text>
                  <Space wrap size={[4, 8]}>
                    {(segment.drivers || []).map(driver => (
                      <Badge 
                        key={driver} 
                        count={driver} 
                        style={{ backgroundColor: 'rgba(0,0,0,0.05)', color: '#555', boxShadow: 'none', border: '1px solid #ddd' }} 
                      />
                    ))}
                  </Space>
                </div>
                
                <Divider style={{ margin: '12px 0' }} />
                
                <Text strong style={{ display: 'block', marginBottom: 12 }}>Retention Strategy:</Text>
                <List
                  dataSource={getRecommendations(segment.name)}
                  renderItem={(item) => (
                    <List.Item style={{ padding: '8px 0', border: 'none' }}>
                      <Space>
                        <span style={{ color: item.color }}>{item.icon}</span>
                        <Text style={{ fontSize: '0.9rem' }}>{item.text}</Text>
                      </Space>
                    </List.Item>
                  )}
                />
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <motion.div variants={itemVariants}>
            <Card title="Comparative Segment Distribution" className="premium-card" borderless>
              <div style={{ height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </Col>

        <Col xs={24} lg={8}>
          <motion.div variants={itemVariants}>
            <Card title="Regional Market Trends" className="premium-card" borderless style={{ height: '100%' }}>
              <List
                itemLayout="vertical"
                dataSource={[
                  { title: "Fiber Expansion", desc: "High churn in Fiber segments due to regional competitor pricing wars.", status: "warning" },
                  { title: "Mobile Bundling", desc: "Multi-service customers show 40% higher retention rates.", status: "success" },
                  { title: "Payment Shifts", desc: "Transition from Electronic Check to Bank Transfer reduces churn by 12%.", status: "processing" }
                ]}
                renderItem={item => (
                  <List.Item style={{ padding: '12px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                      <Badge status={item.status} style={{ marginRight: 8 }} />
                      <Text strong>{item.title}</Text>
                    </div>
                    <Text type="secondary" style={{ fontSize: '0.85rem' }}>{item.desc}</Text>
                  </List.Item>
                )}
              />
              <Button type="dashed" block style={{ marginTop: 24 }}>
                View Full Market Report
              </Button>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default RiskSegmentation;
