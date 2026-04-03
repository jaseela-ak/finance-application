import React, { useState } from 'react';
import { Layout, Menu, Button, Space, Select, Switch, Typography, Avatar } from 'antd';
import {
  LayoutDashboard,
  ReceiptText,
  PieChart,
  User,
  LogOut,
  Moon,
  Sun,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const MainLayout = ({ children, activeKey, onMenuClick }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { role, setRole, theme, toggleTheme } = useAppContext();

  const menuItems = [
    {
      key: 'dashboard',
      icon: <LayoutDashboard size={20} />,
      label: 'Dashboard',
    },
    {
      key: 'transactions',
      icon: <ReceiptText size={20} />,
      label: 'Transactions',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="light"
        className="glass-card"
        style={{ position: 'sticky', top: 0, height: '100vh' }}
      >
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '16px 0' }}>
          <Space>
            <div style={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(37, 99, 235, 0.4)'
            }}>
              <PieChart size={18} color="white" />
            </div>
            {!collapsed && <Title level={4} style={{ margin: 0, fontWeight: 700 }}>Finance</Title>}
          </Space>
        </div>

        <Menu
          mode="inline"
          selectedKeys={[activeKey]}
          items={menuItems}
          onClick={({ key }) => onMenuClick(key)}
          style={{ flex: 1, border: 'none', padding: '0 8px' }}
        />

        {!collapsed && (
          <div style={{ padding: '16px', borderTop: '1px solid hsl(var(--border))' }}>
            <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar icon={<User size={18} />} style={{ background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))' }} />
              <div style={{ overflow: 'hidden' }}>
                <Text strong style={{ display: 'block', fontSize: 13 }}>Jaseela</Text>
                <Text type="secondary" style={{ fontSize: 11 }}>{role.toUpperCase()}</Text>
              </div>
            </div>
          </div>
        )}
      </Sider>

      <Layout>
        <Header style={{
          background: 'hsl(var(--bg-primary))',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          borderBottom: '1px solid hsl(var(--border))',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}>
          <Space size="middle">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'hsl(var(--bg-secondary))', padding: '4px 12px', borderRadius: 20 }}>
              {theme === 'light' ? <Sun size={14} color="#f59e0b" /> : <Moon size={14} color="#6366f1" />}
              <Switch checked={theme === 'dark'} onChange={toggleTheme} size="small" />
            </div>

            <Select
              value={role}
              onChange={(v) => setRole(v)}
              style={{ width: 120 }}
              options={[
                { value: 'viewer', label: <Space><Eye size={14} /> Viewer</Space> },
                { value: 'admin', label: <Space><ShieldCheck size={14} /> Admin</Space> },
              ]}
            />

            <Button icon={<LogOut size={16} />} type="text" />
          </Space>
        </Header>

        <Content style={{ margin: '24px', overflowY: 'auto' }}>
          <div className="animate-fade-in">
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
