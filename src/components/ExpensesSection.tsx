import { useState, useEffect } from 'react';
import { Plus, Trash2, IndianRupee, TrendingDown, TrendingUp, Download, AlertTriangle, PieChart as PieChartIcon, Receipt, Calendar, Wallet, CreditCard } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Expense {
  id: string;
  amount: number;
  category: string;
  subcategory?: string;
  description: string;
  date: string;
  month: string; // YYYY-MM format
  paymentMethod?: string;
}

interface Budget {
  [category: string]: number;
}

interface Savings {
  target: number;
  current: number;
  deadline?: string;
}

const CATEGORIES = [
  { id: 'Food', label: 'Food', icon: '🍽️', subcategories: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'] },
  { id: 'Rent', label: 'Rent', icon: '🏠' },
  { id: 'Transport', label: 'Transport', icon: '🚗', subcategories: ['Public', 'Fuel', 'Cab', 'Maintenance'] },
  { id: 'Bills', label: 'Bills', icon: '💡', subcategories: ['Electricity', 'Water', 'Internet', 'Phone'] },
  { id: 'Shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'Entertainment', label: 'Entertainment', icon: '🎬', subcategories: ['Movies', 'Games', 'Subscriptions'] },
  { id: 'Health', label: 'Health', icon: '⚕️', subcategories: ['Doctor', 'Medicine', 'Gym'] },
  { id: 'Education', label: 'Education', icon: '📚' },
  { id: 'Savings', label: 'Savings', icon: '💰' },
  { id: 'Others', label: 'Others', icon: '📦' },
];

const PAYMENT_METHODS = ['Cash', 'UPI', 'Credit Card', 'Debit Card', 'Net Banking'];

const COLORS = ['#FF6B9D', '#C084FC', '#60A5FA', '#34D399', '#FBBF24', '#F472B6', '#A78BFA', '#FB923C', '#10B981', '#8B5CF6'];

const DARK_COLORS = ['#b794f6', '#9d7ee8', '#8b69d9', '#c9a9ff', '#d4b5ff', '#a78bfa', '#e879f9', '#f0abfc', '#c084fc', '#a78bfa'];

export function ExpensesSection() {
  const currentUser = localStorage.getItem('currentUser') || 'guest';
  
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(0);
  const [budgets, setBudgets] = useState<Budget>({});
  const [savings, setSavings] = useState<Savings>({ target: 0, current: 0 });
  const [isAdding, setIsAdding] = useState(false);
  const [isBudgetView, setIsBudgetView] = useState(false);
  const [newExpense, setNewExpense] = useState<Partial<Expense>>({
    amount: 0,
    category: 'Food',
    subcategory: 'Breakfast',
    description: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash',
  });
  const [selectedMonth, setSelectedMonth] = useState<string>(
    new Date().toISOString().substring(0, 7)
  );
  const [filterCategory, setFilterCategory] = useState<string>('All');

  // Load data from localStorage
  useEffect(() => {
    loadExpenses();
    loadBudgets();
    loadIncome();
    loadSavings();
  }, []);

  const loadExpenses = () => {
    try {
      const stored = localStorage.getItem(`${currentUser}_expenses`);
      if (stored) {
        setExpenses(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load expenses:', error);
    }
  };

  const saveExpensesToStorage = (expensesList: Expense[]) => {
    try {
      localStorage.setItem(`${currentUser}_expenses`, JSON.stringify(expensesList));
      updateLastSaved();
    } catch (error) {
      console.error('Failed to save expenses:', error);
    }
  };

  const loadBudgets = () => {
    try {
      const stored = localStorage.getItem(`${currentUser}_budgets`);
      if (stored) {
        setBudgets(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load budgets:', error);
    }
  };

  const loadIncome = () => {
    try {
      const stored = localStorage.getItem(`${currentUser}_income`);
      if (stored) {
        setMonthlyIncome(Number(stored));
      }
    } catch (error) {
      console.error('Failed to load income:', error);
    }
  };

  const loadSavings = () => {
    try {
      const stored = localStorage.getItem(`${currentUser}_savings`);
      if (stored) {
        setSavings(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load savings:', error);
    }
  };

  const updateLastSaved = () => {
    localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
  };

  const saveIncome = (income: number) => {
    localStorage.setItem(`${currentUser}_income`, income.toString());
    setMonthlyIncome(income);
    updateLastSaved();
  };

  const saveBudgets = (newBudgets: Budget) => {
    localStorage.setItem(`${currentUser}_budgets`, JSON.stringify(newBudgets));
    setBudgets(newBudgets);
    updateLastSaved();
    alert('💰 Budgets saved successfully!');
  };

  const saveSavings = (newSavings: Savings) => {
    localStorage.setItem(`${currentUser}_savings`, JSON.stringify(newSavings));
    setSavings(newSavings);
    updateLastSaved();
  };

  const handleAddExpense = () => {
    if (!newExpense.amount || newExpense.amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    const expense: Expense = {
      id: Date.now().toString(),
      amount: newExpense.amount,
      category: newExpense.category || 'Others',
      subcategory: newExpense.subcategory,
      description: newExpense.description || '',
      date: newExpense.date || new Date().toISOString().split('T')[0],
      month: (newExpense.date || new Date().toISOString().split('T')[0]).substring(0, 7),
      paymentMethod: newExpense.paymentMethod || 'Cash',
    };

    const updatedExpenses = [expense, ...expenses];
    setExpenses(updatedExpenses);
    saveExpensesToStorage(updatedExpenses);
    
    setNewExpense({
      amount: 0,
      category: 'Food',
      subcategory: 'Breakfast',
      description: '',
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Cash',
    });
    setIsAdding(false);
    
    // Check for overspending
    checkOverspending(expense, updatedExpenses);
  };

  const handleDeleteExpense = (id: string) => {
    if (!confirm('Delete this expense?')) return;

    const updatedExpenses = expenses.filter(e => e.id !== id);
    setExpenses(updatedExpenses);
    saveExpensesToStorage(updatedExpenses);
  };

  const checkOverspending = (expense: Expense, expensesList: Expense[]) => {
    const budget = budgets[expense.category];
    if (!budget) return;

    const monthExpenses = expensesList
      .filter(e => e.month === expense.month && e.category === expense.category)
      .reduce((sum, e) => sum + e.amount, 0);

    if (monthExpenses > budget) {
      alert(`⚠️ Warning: You've exceeded your ${expense.category} budget!\nSpent: ₹${monthExpenses.toFixed(2)}\nBudget: ₹${budget.toFixed(2)}`);
    }
  };

  // Calculate statistics
  const monthlyExpenses = expenses.filter(e => e.month === selectedMonth);
  const filteredExpenses = filterCategory === 'All' 
    ? monthlyExpenses 
    : monthlyExpenses.filter(e => e.category === filterCategory);
  
  const totalExpenses = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = monthlyIncome - totalExpenses;

  // Category breakdown
  const categoryData = CATEGORIES.map(cat => {
    const total = monthlyExpenses
      .filter(e => e.category === cat.id)
      .reduce((sum, e) => sum + e.amount, 0);
    return {
      name: cat.label,
      value: total,
      budget: budgets[cat.id] || 0,
      icon: cat.icon,
    };
  }).filter(d => d.value > 0);

  // Food breakdown
  const foodExpenses = monthlyExpenses.filter(e => e.category === 'Food');
  const foodBreakdown = [
    { name: 'Breakfast', value: foodExpenses.filter(e => e.subcategory === 'Breakfast').reduce((sum, e) => sum + e.amount, 0) },
    { name: 'Lunch', value: foodExpenses.filter(e => e.subcategory === 'Lunch').reduce((sum, e) => sum + e.amount, 0) },
    { name: 'Dinner', value: foodExpenses.filter(e => e.subcategory === 'Dinner').reduce((sum, e) => sum + e.amount, 0) },
    { name: 'Snacks', value: foodExpenses.filter(e => e.subcategory === 'Snacks').reduce((sum, e) => sum + e.amount, 0) },
  ].filter(d => d.value > 0);

  // Payment method breakdown
  const paymentData = PAYMENT_METHODS.map(method => ({
    name: method,
    value: monthlyExpenses.filter(e => e.paymentMethod === method).reduce((sum, e) => sum + e.amount, 0),
  })).filter(d => d.value > 0);

  // Monthly comparison (last 6 months)
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    return date.toISOString().substring(0, 7);
  }).reverse();

  const monthlyComparison = last6Months.map(month => ({
    month: new Date(month + '-01').toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
    total: expenses.filter(e => e.month === month).reduce((sum, e) => sum + e.amount, 0),
    budget: Object.values(budgets).reduce((sum, val) => sum + val, 0),
  }));

  // Savings progress
  const savingsProgress = savings.target > 0 ? (savings.current / savings.target) * 100 : 0;

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Date', 'Category', 'Subcategory', 'Description', 'Amount (INR)', 'Payment Method'];
    const rows = monthlyExpenses.map(e => [
      e.date,
      e.category,
      e.subcategory || '',
      e.description,
      e.amount.toFixed(2),
      e.paymentMethod || '',
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses_${selectedMonth}.csv`;
    a.click();
  };

  const selectedCategory = CATEGORIES.find(c => c.id === newExpense.category);
  const isDarkMode = document.documentElement.classList.contains('dark');

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-purple-200 mb-2">💰 Monthly Expenses Tracker</h2>
        <p className="text-pink-700 dark:text-purple-400 italic">Track your spending and stay on budget...</p>
      </div>

      {/* Month Selector & Actions */}
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-500 dark:text-purple-400" />
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-900 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsBudgetView(!isBudgetView)}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40 text-purple-900 dark:text-purple-200 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-800/60 dark:hover:to-pink-800/60 transition-all shadow-sm hover:shadow-md"
          >
            <Wallet className="w-4 h-4 inline mr-2" />
            {isBudgetView ? 'View Expenses' : 'Manage Budget'}
          </button>
          <button
            onClick={exportToCSV}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/40 dark:to-emerald-900/40 text-green-900 dark:text-green-200 hover:from-green-200 hover:to-emerald-200 dark:hover:from-green-800/60 dark:hover:to-emerald-800/60 transition-all flex items-center gap-2 shadow-sm hover:shadow-md"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {isBudgetView ? (
        /* Budget Management View */
        <div className="space-y-6">
          {/* Monthly Income */}
          <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-700/50 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <IndianRupee className="w-6 h-6 text-green-600 dark:text-green-400" />
              <label className="text-xl text-green-900 dark:text-green-200">Monthly Income</label>
            </div>
            <input
              type="number"
              value={monthlyIncome || ''}
              onChange={(e) => saveIncome(Number(e.target.value))}
              placeholder="Enter your monthly income"
              className="w-full px-4 py-3 rounded-lg border-2 border-green-300 dark:border-green-700 bg-white dark:bg-gray-900 text-green-900 dark:text-green-100 text-xl focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900"
            />
          </div>

          {/* Savings Goal */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-6 border-2 border-yellow-200 dark:border-yellow-700/50 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <PieChartIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              <h3 className="text-xl text-yellow-900 dark:text-yellow-200">Savings Goal</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-yellow-900 dark:text-yellow-300 mb-2 text-sm">Target Amount</label>
                <input
                  type="number"
                  value={savings.target || ''}
                  onChange={(e) => saveSavings({ ...savings, target: Number(e.target.value) })}
                  placeholder="₹ Target"
                  className="w-full px-4 py-2 rounded-lg border-2 border-yellow-300 dark:border-yellow-700 bg-white dark:bg-gray-900 text-yellow-900 dark:text-yellow-100"
                />
              </div>
              <div>
                <label className="block text-yellow-900 dark:text-yellow-300 mb-2 text-sm">Current Savings</label>
                <input
                  type="number"
                  value={savings.current || ''}
                  onChange={(e) => saveSavings({ ...savings, current: Number(e.target.value) })}
                  placeholder="₹ Current"
                  className="w-full px-4 py-2 rounded-lg border-2 border-yellow-300 dark:border-yellow-700 bg-white dark:bg-gray-900 text-yellow-900 dark:text-yellow-100"
                />
              </div>
              <div>
                <label className="block text-yellow-900 dark:text-yellow-300 mb-2 text-sm">Deadline (Optional)</label>
                <input
                  type="date"
                  value={savings.deadline || ''}
                  onChange={(e) => saveSavings({ ...savings, deadline: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border-2 border-yellow-300 dark:border-yellow-700 bg-white dark:bg-gray-900 text-yellow-900 dark:text-yellow-100"
                />
              </div>
            </div>
            {savings.target > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-sm text-yellow-900 dark:text-yellow-300 mb-2">
                  <span>Progress: ₹{savings.current.toLocaleString('en-IN')} / ₹{savings.target.toLocaleString('en-IN')}</span>
                  <span>{savingsProgress.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-yellow-200 dark:bg-yellow-900/30 rounded-full h-4 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-yellow-500 dark:to-orange-600 transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(savingsProgress, 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Category Budgets */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-700/50 shadow-lg">
            <h3 className="text-xl text-purple-900 dark:text-purple-200 mb-4">Category Budgets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CATEGORIES.map(cat => (
                <div key={cat.id} className="flex items-center gap-3">
                  <span className="text-2xl">{cat.icon}</span>
                  <div className="flex-1">
                    <label className="block text-sm text-purple-800 dark:text-purple-300 mb-1">{cat.label}</label>
                    <input
                      type="number"
                      value={budgets[cat.id] || ''}
                      onChange={(e) => setBudgets({ ...budgets, [cat.id]: Number(e.target.value) })}
                      placeholder="₹ Budget"
                      className="w-full px-3 py-2 rounded-lg border-2 border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-900 text-purple-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => saveBudgets(budgets)}
              className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg"
            >
              💾 Save All Budgets
            </button>
          </div>
        </div>
      ) : (
        /* Expenses View */
        <div className="space-y-6">
          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl p-5 border-2 border-blue-200 dark:border-blue-700/50 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-2">
                <Wallet className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <span className="text-sm text-blue-700 dark:text-blue-300">Monthly Income</span>
              </div>
              <p className="text-2xl text-blue-900 dark:text-blue-100">₹{monthlyIncome.toLocaleString('en-IN')}</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 rounded-xl p-5 border-2 border-red-200 dark:border-red-700/50 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-2">
                <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
                <span className="text-sm text-red-700 dark:text-red-300">Total Expenses</span>
              </div>
              <p className="text-2xl text-red-900 dark:text-red-100">₹{totalExpenses.toLocaleString('en-IN')}</p>
            </div>

            <div className={`bg-gradient-to-br ${remainingBudget >= 0 ? 'from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30' : 'from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30'} rounded-xl p-5 border-2 ${remainingBudget >= 0 ? 'border-green-200 dark:border-green-700/50' : 'border-orange-200 dark:border-orange-700/50'} shadow-lg hover:shadow-xl transition-all`}>
              <div className="flex items-center justify-between mb-2">
                {remainingBudget >= 0 ? (
                  <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                )}
                <span className={`text-sm ${remainingBudget >= 0 ? 'text-green-700 dark:text-green-300' : 'text-orange-700 dark:text-orange-300'}`}>
                  {remainingBudget >= 0 ? 'Remaining' : 'Over Budget'}
                </span>
              </div>
              <p className={`text-2xl ${remainingBudget >= 0 ? 'text-green-900 dark:text-green-100' : 'text-orange-900 dark:text-orange-100'}`}>
                ₹{Math.abs(remainingBudget).toLocaleString('en-IN')}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl p-5 border-2 border-purple-200 dark:border-purple-700/50 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-2">
                <Receipt className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                <span className="text-sm text-purple-700 dark:text-purple-300">Transactions</span>
              </div>
              <p className="text-2xl text-purple-900 dark:text-purple-100">{monthlyExpenses.length}</p>
            </div>
          </div>

          {/* Overspending Alert */}
          {remainingBudget < 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 dark:border-red-700 rounded-xl p-4 flex items-center gap-3 shadow-lg animate-pulse">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" />
              <div>
                <p className="text-red-900 dark:text-red-200">
                  <strong>Budget Alert!</strong> You've overspent by ₹{Math.abs(remainingBudget).toLocaleString('en-IN')} this month.
                </p>
              </div>
            </div>
          )}

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            {categoryData.length > 0 && (
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border-2 border-pink-200 dark:border-purple-700/50 shadow-lg">
                <h3 className="text-lg text-pink-900 dark:text-purple-200 mb-4 flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5" />
                  Category Breakdown
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={isDarkMode ? DARK_COLORS[index % DARK_COLORS.length] : COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Bar Chart - 6 Month Trend */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border-2 border-pink-200 dark:border-purple-700/50 shadow-lg">
              <h3 className="text-lg text-pink-900 dark:text-purple-200 mb-4">6-Month Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} />
                  <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} />
                  <Tooltip 
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                      border: isDarkMode ? '1px solid #4b5563' : '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="total" fill={isDarkMode ? '#b794f6' : '#C084FC'} name="Spent" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="budget" fill={isDarkMode ? '#9d7ee8' : '#60A5FA'} name="Budget" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Food & Payment Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Food Breakdown */}
            {foodBreakdown.length > 0 && (
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border-2 border-pink-200 dark:border-purple-700/50 shadow-lg">
                <h3 className="text-lg text-pink-900 dark:text-purple-200 mb-4">🍽️ Food Breakdown</h3>
                <div className="space-y-3">
                  {foodBreakdown.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between p-3 bg-pink-50 dark:bg-purple-900/20 rounded-lg">
                      <span className="text-pink-900 dark:text-purple-200">{item.name}</span>
                      <span className="text-pink-900 dark:text-purple-100">₹{item.value.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment Method Breakdown */}
            {paymentData.length > 0 && (
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border-2 border-pink-200 dark:border-purple-700/50 shadow-lg">
                <h3 className="text-lg text-pink-900 dark:text-purple-200 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Methods
                </h3>
                <div className="space-y-3">
                  {paymentData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <span className="text-purple-900 dark:text-purple-200">{item.name}</span>
                      <span className="text-purple-900 dark:text-purple-100">₹{item.value.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Add Expense Button */}
          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 dark:from-purple-600 dark:to-pink-600 text-white hover:from-pink-600 hover:to-purple-600 dark:hover:from-purple-700 dark:hover:to-pink-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-lg"
          >
            <Plus className="w-5 h-5" />
            Add New Expense
          </button>

          {/* Add Expense Form */}
          {isAdding && (
            <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-md w-full shadow-2xl border-2 border-pink-200 dark:border-purple-700 max-h-[90vh] overflow-y-auto">
                <h3 className="text-2xl text-pink-900 dark:text-purple-200 mb-6 flex items-center gap-2">
                  <Plus className="w-6 h-6" />
                  Add Expense
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-pink-800 dark:text-purple-300 mb-2">Amount (₹)</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-400 dark:text-purple-500" />
                      <input
                        type="number"
                        value={newExpense.amount || ''}
                        onChange={(e) => setNewExpense({ ...newExpense, amount: Number(e.target.value) })}
                        placeholder="0.00"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 text-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-pink-800 dark:text-purple-300 mb-2">Category</label>
                    <select
                      value={newExpense.category}
                      onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value, subcategory: undefined })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.icon} {cat.label}</option>
                      ))}
                    </select>
                  </div>

                  {selectedCategory?.subcategories && (
                    <div>
                      <label className="block text-pink-800 dark:text-purple-300 mb-2">Subcategory</label>
                      <select
                        value={newExpense.subcategory || selectedCategory.subcategories[0]}
                        onChange={(e) => setNewExpense({ ...newExpense, subcategory: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none"
                      >
                        {selectedCategory.subcategories.map(sub => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-pink-800 dark:text-purple-300 mb-2">Payment Method</label>
                    <select
                      value={newExpense.paymentMethod}
                      onChange={(e) => setNewExpense({ ...newExpense, paymentMethod: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none"
                    >
                      {PAYMENT_METHODS.map(method => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-pink-800 dark:text-purple-300 mb-2">Date</label>
                    <input
                      type="date"
                      value={newExpense.date}
                      onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-pink-800 dark:text-purple-300 mb-2">Description (optional)</label>
                    <textarea
                      value={newExpense.description}
                      onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                      placeholder="What did you buy?"
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border-2 border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-purple-100 focus:border-purple-400 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleAddExpense}
                      className="flex-1 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 transition-all shadow-md hover:shadow-lg"
                    >
                      Save Expense
                    </button>
                    <button
                      onClick={() => setIsAdding(false)}
                      className="flex-1 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setFilterCategory('All')}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                filterCategory === 'All'
                  ? 'bg-gradient-to-r from-pink-400 to-purple-500 dark:from-purple-600 dark:to-pink-600 text-white shadow-md'
                  : 'bg-pink-100 dark:bg-purple-900/30 text-pink-900 dark:text-purple-200 hover:bg-pink-200 dark:hover:bg-purple-900/50'
              }`}
            >
              All ({monthlyExpenses.length})
            </button>
            {CATEGORIES.map(cat => {
              const count = monthlyExpenses.filter(e => e.category === cat.id).length;
              if (count === 0) return null;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    filterCategory === cat.id
                      ? 'bg-gradient-to-r from-pink-400 to-purple-500 dark:from-purple-600 dark:to-pink-600 text-white shadow-md'
                      : 'bg-pink-100 dark:bg-purple-900/30 text-pink-900 dark:text-purple-200 hover:bg-pink-200 dark:hover:bg-purple-900/50'
                  }`}
                >
                  {cat.icon} {cat.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Expenses List */}
          <div className="space-y-3">
            {filteredExpenses.length === 0 ? (
              <div className="text-center py-12 text-pink-600 dark:text-purple-400">
                <Receipt className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No expenses recorded for this period</p>
                <p className="text-sm mt-2">Click "Add New Expense" to get started!</p>
              </div>
            ) : (
              filteredExpenses.map(expense => (
                <div key={expense.id} className="bg-white dark:bg-gray-900 rounded-xl p-4 border-2 border-pink-100 dark:border-purple-800/50 hover:border-pink-300 dark:hover:border-purple-600/50 transition-all shadow-sm hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">
                          {CATEGORIES.find(c => c.id === expense.category)?.icon}
                        </span>
                        <div>
                          <h4 className="text-pink-900 dark:text-purple-200">
                            {expense.category}
                            {expense.subcategory && <span className="text-sm text-pink-600 dark:text-purple-400"> • {expense.subcategory}</span>}
                          </h4>
                          {expense.description && (
                            <p className="text-sm text-pink-600 dark:text-purple-400">{expense.description}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-pink-700 dark:text-purple-400 mt-2">
                        <span>📅 {new Date(expense.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                        {expense.paymentMethod && <span>💳 {expense.paymentMethod}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-xl text-pink-900 dark:text-purple-100">₹{expense.amount.toLocaleString('en-IN')}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteExpense(expense.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
