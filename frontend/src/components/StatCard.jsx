import React from 'react';
import { Card, Statistic, Space } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, prefix, suffix, icon, color, trend, trendValue }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="premium-card" borderless>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#8c8c8c', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>
              {title}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span style={{ fontSize: '24px', fontWeight: 700, color: '#1a1a2e' }}>
                {prefix}{value}{suffix}
              </span>
              {trend && (
                <span style={{ 
                  color: trend === 'up' ? '#2ecc71' : '#e63946', 
                  fontSize: '12px', 
                  marginLeft: '8px',
                  fontWeight: 600
                }}>
                  {trend === 'up' ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {trendValue}%
                </span>
              )}
            </div>
          </div>
          <div style={{ 
            backgroundColor: `${color}15`, 
            padding: '12px', 
            borderRadius: '12px',
            color: color,
            fontSize: '20px'
          }}>
            {icon}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default StatCard;
