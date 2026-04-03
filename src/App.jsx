import React, { useState } from 'react';
import { Row, Col, Typography, message } from 'antd';
import MainLayout from './components/layout/MainLayout';
import MetricCards from './components/dashboard/MetricCards';
import TrendChart from './components/dashboard/TrendChart';
import SpendingBreakdown from './components/dashboard/SpendingBreakdown';
import Insights from './components/dashboard/Insights';
import TransactionTable from './components/transactions/TransactionTable';
import TransactionForm from './components/transactions/TransactionForm';
import {
  useTransactions,
  useAddTransaction,
  useUpdateTransaction,
  useDeleteTransaction
} from './hooks/useTransactions';

const { Title, Text } = Typography;

const App = () => {
  const [activeKey, setActiveKey] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const { data: transactions = [], isLoading } = useTransactions();
  const addMutation = useAddTransaction();
  const updateMutation = useUpdateTransaction();
  const deleteMutation = useDeleteTransaction();

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    deleteMutation.mutate(id, {
      onSuccess: () => message.success('Transaction deleted'),
      onError: () => message.error('Failed to delete transaction'),
    });
  };

  const handleFormSubmit = (values) => {
    if (editingTransaction) {
      updateMutation.mutate(
        { id: editingTransaction.id, updates: values },
        {
          onSuccess: () => {
            message.success('Transaction updated');
            setIsModalOpen(false);
          },
          onError: () => message.error('Failed to update transaction'),
        }
      );
    } else {
      addMutation.mutate(values, {
        onSuccess: () => {
          message.success('Transaction added');
          setIsModalOpen(false);
        },
        onError: () => message.error('Failed to add transaction'),
      });
    }
  };

  const renderDashboard = () => (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ margin: 0, fontWeight: 700 }}>Welcome back, John!</Title>
        <Text type="secondary" style={{ fontSize: 16 }}>Here's what's happening with your finances today.</Text>
      </div>

      <MetricCards transactions={transactions} loading={isLoading} />

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <TrendChart transactions={transactions} loading={isLoading} />
        </Col>
        <Col xs={24} lg={8}>
          <SpendingBreakdown transactions={transactions} loading={isLoading} />
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Insights transactions={transactions} loading={isLoading} />
        </Col>
        <Col xs={24} lg={12}>
          {/* Recent Transactions Preview or some other metric */}
          <div className="glass-card" style={{ padding: '24px', height: 400 }}>
            <Title level={4} style={{ margin: '0 0 16px 0' }}>Quick Tip</Title>
            <Text type="secondary">
              Consistent tracking is the key to financial freedom. You have logged {transactions.length} transactions this period. Keep it up!
            </Text>
            <div style={{ marginTop: 40, textAlign: 'center' }}>
              <img
                src="https://illustrations.popsy.co/blue/savings.svg"
                alt="Savings"
                style={{ maxHeight: 200, opacity: 0.8 }}
              />
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );

  const renderTransactions = () => (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ margin: 0, fontWeight: 700 }}>Transactions</Title>
        <Text type="secondary" style={{ fontSize: 16 }}>Review and manage your financial records.</Text>
      </div>

      <TransactionTable
        transactions={transactions}
        loading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
    </div>
  );

  return (
    <MainLayout activeKey={activeKey} onMenuClick={setActiveKey}>
      {activeKey === 'dashboard' ? renderDashboard() : renderTransactions()}

      <TransactionForm
        visible={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialValues={editingTransaction}
        loading={addMutation.isPending || updateMutation.isPending}
      />
    </MainLayout>
  );
};

export default App;
