import React from 'react';
import { Card, Typography } from 'antd';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

const TrendChart = ({ transactions, loading }) => {
  // Process data for chart - Balance over time (last 6 months)
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    return dayjs().subtract(5 - i, 'month').format('MMM YYYY');
  });

  const chartData = last6Months.map((month) => {
    const monthStart = dayjs(month, 'MMM YYYY').startOf('month');
    const monthEnd = monthStart.endOf('month');

    const monthTransactions = transactions.filter(t => {
      const tDate = dayjs(t.date);
      return tDate.isBefore(monthEnd) || tDate.isSame(monthEnd);
    });

    const balance = monthTransactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount;
    }, 0);

    const income = transactions
      .filter(t => dayjs(t.date).format('MMM YYYY') === month && t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
      .filter(t => dayjs(t.date).format('MMM YYYY') === month && t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);

    return {
      name: month,
      balance: parseFloat(balance.toFixed(2)),
      income: parseFloat(income.toFixed(2)),
      expense: parseFloat(expense.toFixed(2)),
    };
  });

  return (
    <Card loading={loading} className="glass-card" style={{ height: 400, marginTop: 24 }}>
      <div style={{ marginBottom: 20 }}>
        <Title level={4} style={{ margin: 0 }}>Balance Trend</Title>
        <Text type="secondary">Financial health over the last 6 months</Text>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'hsl(var(--fg-secondary))', fontSize: 12 }}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'hsl(var(--fg-secondary))', fontSize: 12 }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip 
            contentStyle={{ 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
              background: 'hsl(var(--bg-primary))',
              color: 'hsl(var(--fg-primary))'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="balance" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorBalance)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default TrendChart;
