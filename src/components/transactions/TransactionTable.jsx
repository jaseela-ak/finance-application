import React, { useState } from 'react';
import { Table, Tag, Space, Button, Input, Select, Popconfirm, Typography, Card } from 'antd';
import { Search, Edit, Trash2, Plus, Download, Filter } from 'lucide-react';
import dayjs from 'dayjs';
import { useAppContext } from '../../context/AppContext';

const { Text } = Typography;

const TransactionTable = ({ 
  transactions, loading, onEdit, onDelete, onAdd 
}) => {
  const { role } = useAppContext();
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredData = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchText.toLowerCase()) ||
                         t.category.toLowerCase().includes(searchText.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleExport = () => {
    if (!filteredData || filteredData.length === 0) return;

    const headers = ['Date', 'Category', 'Description', 'Type', 'Amount'];
    
    const csvContent = [
      headers.join(','),
      ...filteredData.map(row => {
        const date = dayjs(row.date).format('YYYY-MM-DD');
        // Escape quotes by doubling them
        const category = `"${row.category.replace(/"/g, '""')}"`;
        const description = `"${row.description.replace(/"/g, '""')}"`;
        const type = row.type.toUpperCase();
        const amount = row.type === 'expense' ? `-${row.amount}` : `${row.amount}`;

        return [date, category, description, type, amount].join(',');
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `transactions_export_${dayjs().format('YYYY-MM-DD')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const columns = [
    {
      title: 'Date',
      dataKey: 'date',
      render: (_, record) => (
        <span style={{ fontWeight: 500 }}>{dayjs(record.date).format('MMM DD, YYYY')}</span>
      ),
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
    },
    {
      title: 'Category',
      dataKey: 'category',
      render: (_, record) => (
        <Tag color="default" style={{ borderRadius: 6, fontWeight: 500 }}>{record.category}</Tag>
      ),
    },
    {
      title: 'Description',
      dataKey: 'description',
      render: (_, record) => (
        <Text style={{ fontWeight: 500 }}>{record.description}</Text>
      ),
    },
    {
      title: 'Type',
      dataKey: 'type',
      render: (_, record) => (
        <Tag color={record.type === 'income' ? 'green' : 'red'} icon={record.type === 'income' ? <Plus size={10} /> : <Minus size={10} />} style={{ borderRadius: 6 }}>
          {record.type.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Amount',
      dataKey: 'amount',
      align: 'right',
      render: (_, record) => (
        <span style={{ 
          fontWeight: 700, 
          color: record.type === 'income' ? 'hsl(var(--success))' : 'hsl(var(--destructive))' 
        }}>
          {record.type === 'income' ? '+' : '-'}${record.amount.toFixed(2)}
        </span>
      ),
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="text" 
            icon={<Edit size={16} />} 
            onClick={() => onEdit(record)} 
            disabled={role === 'viewer'}
          />
          <Popconfirm
            title="Delete transaction?"
            onConfirm={() => onDelete(record.id)}
            okText="Yes"
            cancelText="No"
            disabled={role === 'viewer'}
          >
            <Button 
              type="text" 
              danger 
              icon={<Trash2 size={16} />} 
              disabled={role === 'viewer'}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const Minus = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 4 }}>
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );

  return (
    <Card className="glass-card premium-shadow">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
        <Space size="middle" wrap>
          <Input
            placeholder="Search transactions..."
            prefix={<Search size={16} color="hsl(var(--fg-secondary))" />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            style={{ width: 250, borderRadius: 8 }}
          />
          <Select
            value={filterType}
            onChange={(v) => setFilterType(v)}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'income', label: 'Income' },
              { value: 'expense', label: 'Expense' },
            ]}
            suffixIcon={<Filter size={14} />}
          />
        </Space>
        
        <Space>
          <Button icon={<Download size={16} />} onClick={handleExport} style={{ borderRadius: 8 }}>Export</Button>
          <Button 
            type="primary" 
            icon={<Plus size={16} />} 
            onClick={onAdd}
            disabled={role === 'viewer'}
            style={{ borderRadius: 8, height: 40, padding: '0 20px' }}
          >
            Add Transaction
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        loading={loading}
        rowKey="id"
        pagination={{ pageSize: 8, showSizeChanger: false }}
        style={{ borderRadius: 12, overflow: 'hidden' }}
      />
    </Card>
  );
};

export default TransactionTable;
