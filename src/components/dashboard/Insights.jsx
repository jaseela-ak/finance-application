import React from 'react';
import { Card, Typography, List, Tag, Space } from 'antd';
import { Lightbulb, TrendingUp, TrendingDown, CircleDollarSign } from 'lucide-react';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

const Insights = ({ transactions, loading }) => {
  if (loading) return <Card loading={true} className="glass-card" style={{ height: 400 }} />;

  const currentMonth = dayjs().month();
  const lastMonth = dayjs().subtract(1, 'month').month();

  const getMonthExpense = (month) => {
    return transactions
      .filter(t => dayjs(t.date).month() === month && t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
  };

  const currentMonthExp = getMonthExpense(currentMonth);
  const lastMonthExp = getMonthExpense(lastMonth);
  const diff = currentMonthExp - lastMonthExp;
  const percentage = lastMonthExp > 0 ? (diff / lastMonthExp) * 100 : 0;

  const expenseByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const highestCategory = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1])[0];

  const insights = [
    {
      title: 'Highest Spending Category',
      description: highestCategory
        ? `You've spent the most on ${highestCategory[0]} ($${highestCategory[1].toFixed(2)}). Consider setting a budget for this category.`
        : 'No expenses tracked yet.',
      icon: <CircleDollarSign size={20} color="#3b82f6" />,
      tag: highestCategory ? <Tag color="blue">{highestCategory[0]}</Tag> : null
    },
    {
      title: 'Monthly Comparison',
      description: diff > 0
        ? `Spending is up by ${percentage.toFixed(1)}% compared to last month.`
        : `Great job! You've spent ${Math.abs(percentage).toFixed(1)}% less than last month.`,
      icon: diff > 0 ? <TrendingUp size={20} color="#ef4444" /> : <TrendingDown size={20} color="#10b981" />,
      tag: <Tag color={diff > 0 ? 'red' : 'green'}>{diff > 0 ? 'Increase' : 'Savings'}</Tag>
    },
    {
      title: 'Savings Potential',
      description: 'You can save up to 15% by reducing your frequent "Food & Dining" expenses.',
      icon: <Lightbulb size={20} color="#f59e0b" />,
      tag: <Tag color="orange">Tip</Tag>
    }
  ];

  return (
    <Card className="glass-card" style={{ height: 400 }}>
      <div style={{ marginBottom: 20 }}>
        <Title level={4} style={{ margin: 0 }}>Smart Insights</Title>
        <Text type="secondary">Derived from your financial activity</Text>
      </div>

      <List
        itemLayout="horizontal"
        dataSource={insights}
        renderItem={(item) => (
          <List.Item style={{ padding: '16px 0' }}>
            <List.Item.Meta
              avatar={
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', background: 'hsl(var(--bg-secondary))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
              }
              title={
                <Space>
                  <span style={{ fontWeight: 600 }}>{item.title}</span>
                  {item.tag}
                </Space>
              }
              description={item.description}
            />
          </List.Item>
        )}
      />
    </Card>
  );
};

export default Insights;
