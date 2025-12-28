import { useState } from 'react';
import { useTheme } from './ThemeContext';
import { BookOpen, Sparkles, User, Lock, Mail, Moon, Sun } from 'lucide-react';

interface LoginPageProps {
  onLogin: (username: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const { theme, toggleTheme } = useTheme();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Get stored users
    const users = JSON.parse(localStorage.getItem('diaryUsers') || '{}');

    if (!users[formData.username]) {
      setError('User not found. Please sign up first.');
      return;
    }

    if (users[formData.username].password !== formData.password) {
      setError('Incorrect password');
      return;
    }

    // Store current session
    localStorage.setItem('currentUser', formData.username);
    onLogin(formData.username);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Get stored users
    const users = JSON.parse(localStorage.getItem('diaryUsers') || '{}');

    if (users[formData.username]) {
      setError('Username already exists');
      return;
    }

    // Create new user
    users[formData.username] = {
      email: formData.email,
      password: formData.password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('diaryUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', formData.username);
    onLogin(formData.username);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-950 dark:to-gray-900 flex items-center justify-center p-4">
      {/* Theme Toggle - Top Right */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 p-3 rounded-lg bg-white/80 dark:bg-gray-800/80 text-pink-900 dark:text-yellow-400 hover:bg-white dark:hover:bg-gray-700 transition-all shadow-lg backdrop-blur-sm border border-pink-200 dark:border-purple-800"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg mb-4 border border-pink-200 dark:border-purple-800">
            <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-3 rounded-xl">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl text-pink-900 dark:text-pink-200 flex items-center gap-2">
                Memory Diary
                <Sparkles className="w-5 h-5 text-purple-500 dark:text-purple-400" />
              </h1>
              <p className="text-xs text-pink-600 dark:text-pink-400">Your personal sanctuary</p>
            </div>
          </div>
          <p className="text-pink-700 dark:text-pink-400 italic">
            {isSignup ? 'Begin your journey...' : 'Welcome back...'}
          </p>
        </div>

        {/* Login/Signup Form */}
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-xl border border-pink-200 dark:border-purple-800 p-8">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => {
                setIsSignup(false);
                setError('');
                setFormData({ username: '', email: '', password: '', confirmPassword: '' });
              }}
              className={`flex-1 py-2 rounded-lg transition-all ${
                !isSignup
                  ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white shadow-md'
                  : 'bg-pink-100 dark:bg-gray-800 text-pink-900 dark:text-pink-200 hover:bg-pink-200 dark:hover:bg-gray-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsSignup(true);
                setError('');
                setFormData({ username: '', email: '', password: '', confirmPassword: '' });
              }}
              className={`flex-1 py-2 rounded-lg transition-all ${
                isSignup
                  ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white shadow-md'
                  : 'bg-pink-100 dark:bg-gray-800 text-pink-900 dark:text-pink-200 hover:bg-pink-200 dark:hover:bg-gray-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-4">
            {/* Username */}
            <div>
              <label className="block text-pink-900 dark:text-pink-200 mb-2 flex items-center gap-2">
                <User className="w-4 h-4" />
                Username
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="Your username"
                className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-800 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
              />
            </div>

            {/* Email (only for signup) */}
            {isSignup && (
              <div>
                <label className="block text-pink-900 dark:text-pink-200 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-800 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
                />
              </div>
            )}

            {/* Password */}
            <div>
              <label className="block text-pink-900 dark:text-pink-200 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder={isSignup ? 'Create a password (min 6 characters)' : 'Your password'}
                className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-800 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
              />
            </div>

            {/* Confirm Password (only for signup) */}
            {isSignup && (
              <div>
                <label className="block text-pink-900 dark:text-pink-200 mb-2 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Confirm your password"
                  className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-800 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
                />
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {isSignup ? 'Create My Diary' : 'Open My Diary'}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-pink-700 dark:text-pink-400 italic">
              {isSignup
                ? '💫 Your diary will be saved securely in your browser'
                : '✨ Enter your sanctuary of memories'}
            </p>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="mt-6 text-center bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-lg p-4 border border-pink-200 dark:border-purple-800">
          <p className="text-xs text-pink-800 dark:text-pink-300">
            🔒 Your diary is stored locally on your device. No data is sent to any server.
            <br />
            This is your private, safe space.
          </p>
        </div>
      </div>
    </div>
  );
}