import React from 'react';
import { Card, Row, Col, Statistic, Tooltip } from 'antd';
import { TrendingUp, TrendingDown, Wallet, Info } from 'lucide-react';

const MetricCards = ({ transactions, loading }) => {
  const totals = transactions.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      else acc.expense += t.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );

  const balance = totals.income - totals.expense;

  const metrics = [
    {
      title: 'Total Balance',
      value: balance,
      prefix: <Wallet size={20} color="#3b82f6" />,
      color: '#3b82f6',
      tooltip: 'Your current net worth based on tracked transactions',
    },
    {
      title: 'Total Income',
      value: totals.income,
      prefix: <TrendingUp size={20} color="#10b981" />,
      color: '#10b981',
      tooltip: 'Cumulative income from all sources',
    },
    {
      title: 'Total Expenses',
      value: totals.expense,
      prefix: <TrendingDown size={20} color="#ef4444" />,
      color: '#ef4444',
      tooltip: 'Total spending across all categories',
    },
  ];

  return (
    <Row gutter={[24, 24]}>
      {metrics.map((m, index) => (
        <Col xs={24} sm={8} key={index}>
          <Card loading={loading} className="glass-card premium-shadow" style={{ padding: '0 8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ 
                width: 44, 
                height: 44, 
                borderRadius: 12, 
                background: `hsl(var(--bg-secondary))`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: `1px solid hsl(var(--border))`
              }}>
                {m.prefix}
              </div>
              <Tooltip title={m.tooltip}>
                <Info size={16} color="hsl(var(--fg-secondary))" style={{ cursor: 'help' }} />
              </Tooltip>
            </div>
            <Statistic
              title={<span style={{ color: 'hsl(var(--fg-secondary))', fontWeight: 500 }}>{m.title}</span>}
              value={m.value}
              precision={2}
              prefix="$"
              valueStyle={{ 
                color: 'hsl(var(--fg-primary))', 
                fontSize: 28, 
                fontWeight: 700,
                fontFamily: 'Outfit, sans-serif'
              }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default MetricCards;
