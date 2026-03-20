import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, theme, Avatar, Space, Badge, Tooltip, Popover, List, Drawer, Switch, Select, message, Divider } from 'antd';
import {
  DashboardOutlined,
  ThunderboltOutlined,
  BarChartOutlined,
  PieChartOutlined,
  TeamOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  BellOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';

// Pages
import Dashboard from './pages/Dashboard';
import PredictChurn from './pages/PredictChurn';
import EDAAnalytics from './pages/EDAAnalytics';
import ModelPerformance from './pages/ModelPerformance';
import RiskSegmentation from './pages/RiskSegmentation';

const { Header, Sider, Content } = Layout;

const App = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: <Link to="/">Dashboard</Link>,
    },
    {
      key: '/predict',
      icon: <ThunderboltOutlined />,
      label: <Link to="/predict">Predict Churn</Link>,
    },
    {
      key: '/analytics',
      icon: <BarChartOutlined />,
      label: <Link to="/analytics">EDA Analytics</Link>,
    },
    {
      key: '/performance',
      icon: <PieChartOutlined />,
      label: <Link to="/performance">Performance</Link>,
    },
    {
      key: '/segmentation',
      icon: <TeamOutlined />,
      label: <Link to="/segmentation">Risk Analysis</Link>,
    },
  ];

  const getPageTitle = () => {
    const item = menuItems.find(i => i.key === location.pathname);
    return item ? (typeof item.label === 'string' ? item.label : item.label.props.children) : 'Dashboard';
  };

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'High Risk Alert', description: '5 new high-risk customers detected in "Month-to-month" segment.', time: '2 mins ago', type: 'error' },
    { id: 2, title: 'Model Retrained', description: 'Churn prediction model updated with latest Feb data. Accuracy: 94.2%', time: '1 hour ago', type: 'success' },
    { id: 3, title: 'Revenue at Risk', description: 'Potential $12,400 churn risk identified for VIP accounts.', time: '3 hours ago', type: 'warning' },
  ]);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [autoAnalysis, setAutoAnalysis] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const notificationContent = (
    <div style={{ width: 300 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #f0f0f0' }}>
        <span style={{ fontWeight: 600 }}>System Notifications</span>
        <Button type="link" size="small" onClick={() => setNotifications([])}>Clear all</Button>
      </div>
      <List
        size="small"
        dataSource={notifications}
        renderItem={item => (
          <List.Item style={{ padding: '12px 0' }}>
            <List.Item.Meta
              avatar={<Badge status={item.type} />}
              title={<span style={{ fontSize: '14px', fontWeight: 600 }}>{item.title}</span>}
              description={
                <div>
                  <div style={{ fontSize: '12px', color: '#595959', marginBottom: 4 }}>{item.description}</div>
                  <div style={{ fontSize: '11px', color: '#8c8c8c' }}>{item.time}</div>
                </div>
              }
            />
          </List.Item>
        )}
        locale={{ emptyText: <div style={{ padding: '20px 0', textAlign: 'center', color: '#bfbfbf' }}>No new notifications</div> }}
      />
      {notifications.length > 0 && (
        <Button type="primary" block style={{ marginTop: 12 }} size="small">
          View All Alerts
        </Button>
      )}
    </div>
  );

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        width={260}
        className="premium-sidebar"
      >
        <div className="sidebar-logo">
          <ThunderboltOutlined style={{ color: '#e63946', fontSize: '24px', marginRight: collapsed ? 0 : 12 }} />
          {!collapsed && <span className="gradient-text">CHURN AI</span>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={[location.pathname]}
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ borderRight: 0, marginTop: 16 }}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: '0 24px',
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 1,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          <Space size="middle">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: '16px', width: 64, height: 64 }}
            />
            <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#1e1e2d' }}>
              {getPageTitle()}
            </h2>
          </Space>
          
          <Space size="large">
            <Popover 
              content={notificationContent} 
              title={null} 
              trigger="click" 
              placement="bottomRight"
              overlayClassName="premium-popover"
            >
              <Tooltip title="Notifications">
                <Badge count={notifications.length} size="small" offset={[2, 0]}>
                  <Button type="text" icon={<BellOutlined style={{ fontSize: '18px' }} />} />
                </Badge>
              </Tooltip>
            </Popover>
            
            <Tooltip title="Settings">
              <Button 
                type="text" 
                icon={<SettingOutlined style={{ fontSize: '18px' }} />} 
                onClick={() => setSettingsVisible(true)}
              />
            </Tooltip>
            
            <Space className="user-profile" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 8 }}>
              <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#e63946' }} />
              {!collapsed && (
                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Telecom Admin</span>
                  <span style={{ fontSize: '12px', color: '#8c8c8c' }}>Super User</span>
                </div>
              )}
            </Space>
          </Space>
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: 'transparent',
            borderRadius: borderRadiusLG,
          }}
        >
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/predict" element={<PredictChurn />} />
              <Route path="/analytics" element={<EDAAnalytics />} />
              <Route path="/performance" element={<ModelPerformance />} />
              <Route path="/segmentation" element={<RiskSegmentation />} />
            </Routes>
          </AnimatePresence>
        </Content>
      </Layout>

      <Drawer
        title={<span style={{ fontWeight: 700 }}><SettingOutlined /> System Settings</span>}
        placement="right"
        onClose={() => setSettingsVisible(false)}
        open={settingsVisible}
        width={350}
        extra={
          <Button type="primary" onClick={() => {
            message.success('Settings saved successfully!');
            setSettingsVisible(false);
          }}>Save</Button>
        }
      >
        <div style={{ marginBottom: 32 }}>
          <h4 style={{ color: '#8c8c8c', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px', marginBottom: 16 }}>Appearance</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Dark Mode Interface</span>
            <Switch checked={darkMode} onChange={(checked) => {
              setDarkMode(checked);
              message.info(checked ? 'Dark mode enabled' : 'Light mode enabled');
            }} />
          </div>
        </div>

        <div style={{ marginBottom: 32 }}>
          <h4 style={{ color: '#8c8c8c', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px', marginBottom: 16 }}>Core Engine</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span>Automatic Risk Analysis</span>
            <Switch checked={autoAnalysis} onChange={setAutoAnalysis} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <span style={{ display: 'block', marginBottom: 8 }}>Model Update Frequency</span>
            <Select defaultValue="weekly" style={{ width: '100%' }}>
              <Option value="daily">Daily</Option>
              <Option value="weekly">Weekly</Option>
              <Option value="monthly">Monthly</Option>
            </Select>
          </div>
        </div>

        <div style={{ marginBottom: 32 }}>
          <h4 style={{ color: '#8c8c8c', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px', marginBottom: 16 }}>Alerts & Hooks</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span>Email Churn Alerts</span>
            <Switch defaultChecked />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Slack CRM Sync</span>
            <Switch />
          </div>
        </div>

        <Divider />
        <Button block danger icon={<ThunderboltOutlined />}>Re-train Global Model</Button>
      </Drawer>
    </Layout>
  );
};

const RootApp = () => (
  <Router>
    <App />
  </Router>
);

export default RootApp;
