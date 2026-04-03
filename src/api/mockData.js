import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';

export const INITIAL_CATEGORIES = [
  'Food & Dining',
  'Utilities',
  'Rent',
  'Shopping',
  'Transportation',
  'Entertainment',
  'Salary',
  'Investments',
  'Healthcare',
  'Miscellaneous'
];

export const generateMockTransactions = () => {
  const transactions = [];
  const now = dayjs();

  // Add some salary for each month (last 6 months)
  for (let i = 0; i < 6; i++) {
    transactions.push({
      id: uuidv4(),
      date: now.subtract(i, 'month').date(1).toISOString(),
      amount: 5000,
      category: 'Salary',
      description: 'Monthly Salary',
      type: 'income',
    });
  }

  // Add some random expenses
  const expenseCategories = INITIAL_CATEGORIES.filter(c => c !== 'Salary' && c !== 'Investments');
  
  for (let i = 0; i < 50; i++) {
    const randomDays = Math.floor(Math.random() * 180);
    const category = expenseCategories[Math.floor(Math.random() * expenseCategories.length)];
    const amount = parseFloat((Math.random() * 200 + 10).toFixed(2));
    
    transactions.push({
      id: uuidv4(),
      date: now.subtract(randomDays, 'day').toISOString(),
      amount,
      category,
      description: `Payment for ${category.toLowerCase()}`,
      type: 'expense',
    });
  }

  // Add some investments
  for (let i = 0; i < 3; i++) {
    transactions.push({
      id: uuidv4(),
      date: now.subtract(i * 2, 'month').date(15).toISOString(),
      amount: 800,
      category: 'Investments',
      description: 'Dividends',
      type: 'income',
    });
  }

  return transactions.sort((a, b) => dayjs(b.date).unix() - dayjs(a.date).unix());
};
