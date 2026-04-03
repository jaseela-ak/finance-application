import { generateMockTransactions } from './mockData';

const STORAGE_KEY = 'finance_dashboard_transactions';

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const transactionService = {
  getTransactions: async () => {
    await wait(500); // Simulate API latency
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const initial = generateMockTransactions();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(stored);
  },

  addTransaction: async (transaction) => {
    await wait(800);
    const transactions = await transactionService.getTransactions();
    const newTransaction = {
      ...transaction,
      id: crypto.randomUUID()
    };
    const updated = [newTransaction, ...transactions];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newTransaction;
  },

  updateTransaction: async (id, updates) => {
    await wait(800);
    const transactions = await transactionService.getTransactions();
    const index = transactions.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Transaction not found');

    const updatedTransaction = { ...transactions[index], ...updates };
    transactions[index] = updatedTransaction;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    return updatedTransaction;
  },

  deleteTransaction: async (id) => {
    await wait(600);
    const transactions = await transactionService.getTransactions();
    const filtered = transactions.filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  }
};
