import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select, DatePicker, Row, Col, Space } from 'antd';
import dayjs from 'dayjs';
import { INITIAL_CATEGORIES } from '../../api/mockData';
import { ReceiptText, DollarSign, Calendar, Tag as TagIcon, Layout } from 'lucide-react';

const TransactionForm = ({
  visible, onCancel, onSubmit, initialValues, loading
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue({
          ...initialValues,
          date: dayjs(initialValues.date),
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ date: dayjs(), type: 'expense' });
      }
    }
  }, [visible, initialValues, form]);

  const handleFinish = (values) => {
    onSubmit({
      ...values,
      date: values.date.toISOString(),
    });
  };

  return (
    <Modal
      title={initialValues ? 'Edit Transaction' : 'New Transaction'}
      open={visible}
      onCancel={onCancel}
      confirmLoading={loading}
      onOk={() => form.submit()}
      okText={initialValues ? 'Update' : 'Create'}
      width={600}
      destroyOnClose
      style={{ borderRadius: 16 }}
      bodyStyle={{ padding: '24px 0' }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ type: 'expense', date: dayjs() }}
        style={{ padding: '0 24px' }}
      >
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="description"
              label={<Space><Layout size={14} /> Description</Space>}
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input placeholder="Rent, Groceries, Salary, etc." size="large" />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="amount"
              label={<Space><DollarSign size={14} /> Amount</Space>}
              rules={[{ required: true, message: 'Required' }]}
            >
              <InputNumber
                style={{ width: '100%' }}
                prefix="$"
                min={0.01}
                precision={2}
                size="large"
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="type"
              label={<Space><ReceiptText size={14} /> Type</Space>}
              rules={[{ required: true }]}
            >
              <Select size="large">
                <Select.Option value="income">Income</Select.Option>
                <Select.Option value="expense">Expense</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="category"
              label={<Space><TagIcon size={14} /> Category</Space>}
              rules={[{ required: true }]}
            >
              <Select size="large">
                {INITIAL_CATEGORIES.map(c => (
                  <Select.Option key={c} value={c}>{c}</Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="date"
              label={<Space><Calendar size={14} /> Date</Space>}
              rules={[{ required: true }]}
            >
              <DatePicker style={{ width: '100%' }} size="large" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default TransactionForm;
