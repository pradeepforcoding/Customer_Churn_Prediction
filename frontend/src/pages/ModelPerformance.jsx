import React from 'react';
import { Row, Col, Card, Progress, Space, Typography, Badge, Table, Divider } from 'antd';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const ModelPerformance = () => {
  const metrics = [
    { name: 'Accuracy', value: 85, color: '#4a90d9', desc: 'Overall correct predictions' },
    { name: 'Precision', value: 82, color: '#2ecc71', desc: 'Correct churn predictions' },
    { name: 'Recall', value: 76, color: '#f39c12', desc: 'Actual churners caught' },
    { name: 'F1 Score', value: 79, color: '#e63946', desc: 'Balanced model score' },
  ];

  const featureImportance = [
    { name: 'Contract Type', value: 0.28, color: '#e63946' },
    { name: 'Monthly Charges', value: 0.18, color: '#e63946' },
    { name: 'Tenure', value: 0.15, color: '#f39c12' },
    { name: 'Total Charges', value: 0.12, color: '#f39c12' },
    { name: 'Tech Support', value: 0.08, color: '#4a90d9' },
    { name: 'Internet Service', value: 0.07, color: '#4a90d9' },
    { name: 'Online Security', value: 0.05, color: '#2ecc71' },
    { name: 'Payment Method', value: 0.04, color: '#2ecc71' },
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
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ fontWeight: 800 }}>Model Performance</Title>
        <Text type="secondary">Evaluation metrics for the Random Forest Classifier</Text>
      </div>

      <Row gutter={[24, 24]}>
        {metrics.map((m) => (
          <Col xs={12} lg={6} key={m.name}>
            <motion.div variants={itemVariants}>
              <Card className="premium-card" borderless style={{ textAlign: 'center' }}>
                <Progress 
                  type="dashboard" 
                  percent={m.value} 
                  strokeColor={m.color}
                  strokeWidth={10}
                />
                <Title level={4} style={{ margin: '12px 0 4px 0' }}>{m.name}</Title>
                <Text type="secondary" style={{ fontSize: '0.8rem' }}>{m.desc}</Text>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={14}>
          <motion.div variants={itemVariants}>
            <Card title="Feature Importance Analysis" className="premium-card" borderless>
              <div style={{ height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={featureImportance} layout="vertical" margin={{ left: 30, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={120} />
                    <Tooltip contentStyle={{ borderRadius: 12 }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {featureImportance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ marginTop: 16, padding: 16, background: '#f0f7ff', borderRadius: 8 }}>
                <Text>💡 <strong>Contract Type</strong> and <strong>Monthly Charges</strong> are the dominant predictive features, contributing to over 45% of the model's decision logic.</Text>
              </div>
            </Card>
          </motion.div>
        </Col>

        <Col xs={24} lg={10}>
          <motion.div variants={itemVariants}>
            <Card title="Confusion Matrix" className="premium-card" borderless>
              <div style={{ padding: '20px 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr 1fr', gap: 12, textAlign: 'center' }}>
                  <div />
                  <Text strong>Predicted: Stay</Text>
                  <Text strong>Predicted: Churn</Text>
                  
                  <Text strong style={{ alignSelf: 'center' }}>Actual: Stay</Text>
                  <div style={{ background: '#e6f7ff', padding: 24, borderRadius: 8 }}>
                    <Title level={3} style={{ color: '#1890ff', margin: 0 }}>950</Title>
                    <Text type="secondary" style={{ fontSize: '0.7rem' }}>True Negative</Text>
                  </div>
                  <div style={{ background: '#fff1f0', padding: 24, borderRadius: 8 }}>
                    <Title level={3} style={{ color: '#f5222d', margin: 0 }}>67</Title>
                    <Text type="secondary" style={{ fontSize: '0.7rem' }}>False Positive</Text>
                  </div>

                  <Text strong style={{ alignSelf: 'center' }}>Actual: Churn</Text>
                  <div style={{ background: '#fff1f0', padding: 24, borderRadius: 8 }}>
                    <Title level={3} style={{ color: '#f5222d', margin: 0 }}>93</Title>
                    <Text type="secondary" style={{ fontSize: '0.7rem' }}>False Negative</Text>
                  </div>
                  <div style={{ background: '#f6ffed', padding: 24, borderRadius: 8 }}>
                    <Title level={3} style={{ color: '#52c41a', margin: 0 }}>299</Title>
                    <Text type="secondary" style={{ fontSize: '0.7rem' }}>True Positive</Text>
                  </div>
                </div>
              </div>
              <Divider />
              <div style={{ padding: '10px 16px', background: '#f6ffed', borderRadius: 8 }}>
                <Text style={{ fontSize: '0.85rem' }}>✅ Model successfully identified <strong>299</strong> high-risk churners. The low rate of False Positives ensures marketing spend is not wasted on loyal customers.</Text>
              </div>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default ModelPerformance;
