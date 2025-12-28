# Memory Diary Setup Guide

## Welcome to Your Memory Diary! 📖✨

This comprehensive guide will help you set up and use your personal Memory Diary web application with complete database integration.

---

## Table of Contents

1. [Features Overview](#features-overview)
2. [Quick Start](#quick-start)
3. [Database Setup](#database-setup)
4. [User Authentication](#user-authentication)
5. [Using the Diary](#using-the-diary)
6. [Expenses Tracker](#expenses-tracker)
7. [Dark Mode](#dark-mode)
8. [Data Storage](#data-storage)
9. [Troubleshooting](#troubleshooting)

---

## Features Overview

Your Memory Diary includes:

### 📖 **Diary Sections**
- **Daily Diary**: Calendar and list views with mood tracking
- **About Me**: Personal information section
- **Shows & Dramas**: Track shows you've watched
- **Movies**: Track your favorite movies
- **People to Meet**: Wishlist of people you'd like to meet
- **Reflections**: Personal reflections and life lessons
- **Favorites**: Quick lists of songs, characters, couples, quotes, aesthetics
- **Future Me**: Letters to your future self
- **Free Pages**: Unstructured journaling

### 💰 **Expenses Tracker**
- Monthly expense tracking with categories
- Food breakdown (Breakfast, Lunch, Dinner)
- Budget management and overspending alerts
- Interactive charts (Pie chart, Bar chart)
- Monthly reports and CSV export
- Categories: Food, Rent, Transport, Bills, Shopping, Entertainment, Savings, Others

### 🎨 **Interface Features**
- Light/Dark theme toggle
- Beautiful pink-purple gradient aesthetic
- Responsive design for mobile and desktop
- Calendar view with highlighted entry dates
- Mood and weather tracking

---

## Quick Start

### Step 1: Access the Application

Open the application in your web browser. You'll be greeted with a login page.

### Step 2: Create an Account or Login

- **Sign Up**: Enter a username and password to create your account
- **Login**: Use your credentials to access your diary

**Note**: Currently using localStorage for demo purposes. For production deployment, full Supabase authentication is recommended.

---

## Database Setup

The application uses Supabase as the backend database. Here's how data is structured:

### Current Storage Method

- **LocalStorage**: User data is currently stored in browser localStorage for quick prototyping
- **Backend Ready**: Server routes are configured for Supabase integration

### Migrating to Full Database (Optional)

If you want to enable full database storage:

1. **Supabase Project Setup**:
   - Create a free account at [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key from Project Settings > API

2. **Update Configuration**:
   - Open `/utils/supabase/info.tsx`
   - Replace projectId and publicAnonKey with your values

3. **Enable Authentication**:
   - In Supabase dashboard, go to Authentication > Providers
   - Enable Email provider
   - Optional: Enable social login (Google, Facebook, etc.)

### Database Tables (Auto-created via KV Store)

The application uses a key-value store system that creates these virtual tables:
- `diary_entries`: All diary entries with date, mood, weather, content
- `expenses`: Expense tracking data
- `budgets`: Category-wise budget limits
- `income`: Monthly income data

---

## User Authentication

### Creating an Account

1. Click "Sign Up" on the login page
2. Enter desired username
3. Create a secure password
4. Click "Create Account"

### Logging In

1. Enter your username
2. Enter your password
3. Click "Login"

### Security Features

- Each user's data is completely isolated
- Passwords are stored securely (in production with Supabase)
- Auto-logout for inactivity (optional feature)

---

## Using the Diary

### Daily Diary Section

**Calendar View**:
1. Click "📖 Daily Diary" tab
2. Toggle to "Calendar View"
3. Days with entries show a purple dot
4. Click any date to view/add entries for that day
5. Today's date is highlighted with a pink ring

**List View**:
1. Click "List View" to see all entries chronologically
2. Edit entries by clicking the edit icon
3. Delete entries with the trash icon

**Adding an Entry**:
1. Click "Write About Today"
2. Select date, mood, and weather
3. Add an optional title
4. Write your thoughts
5. Click "Save Entry"

**Mood Tracking**:
- Choose from: Amazing, Happy, Grateful, Calm, Neutral, Tired, Sad, Anxious, Angry, Confused
- Each mood has unique color coding

**Weather Options**:
- Sunny, Cloudy, Rainy, Stormy, Snowy, Windy

### Other Sections

Navigate using the tab bar at the top. Each section autosaves your data.

---

## Expenses Tracker

### Setup Your Budget

1. Go to **💰 Expenses** tab
2. Click "Manage Budget"
3. Enter your monthly income
4. Set budget limits for each category:
   - Food (with Breakfast, Lunch, Dinner breakdown)
   - Rent
   - Transport
   - Bills
   - Shopping
   - Entertainment
   - Savings
   - Others
5. Click "Save Budgets"

### Adding Expenses

1. Click "Add New Expense"
2. Select date
3. Enter amount
4. Choose category
5. If Food category: select subcategory (Breakfast/Lunch/Dinner)
6. Add description
7. Click "Save Expense"

### Viewing Analytics

The dashboard shows:
- **Monthly Income**: Total income for the month
- **Total Expenses**: Sum of all expenses
- **Remaining/Over Budget**: Balance calculation
- **Food Spending**: Special breakdown for food expenses

**Charts**:
- **Pie Chart**: Visual category breakdown
- **Bar Chart**: 6-month expense trend
- **Food Breakdown**: Breakfast vs Lunch vs Dinner spending

### Budget Alerts

- Automatic warnings when you exceed category budgets
- Special alerts for food spending
- Visual indicators in red for overspending

### Exporting Data

1. Select desired month
2. Click "Export CSV"
3. Download expense report for that month

---

## Dark Mode

### Enabling Dark Mode

Click the **Moon** icon (🌙) in the header to toggle dark mode.

### Features

- Persists across sessions (stored in localStorage)
- All components support dark mode
- Beautiful purple-themed dark interface
- Automatic color adaptation for charts and UI elements

---

## Data Storage

### Current Implementation

**Browser Storage (localStorage)**:
- Data stored locally in your browser
- Separate data for each user
- Survives page refreshes
- Cleared if you clear browser data

### Data Saved

- All diary entries (across all sections)
- Expense records
- Budget settings
- User preferences (theme)
- Last saved timestamp

### Backup Recommendations

Since data is currently in localStorage:
1. Export expenses monthly (CSV)
2. Periodically copy diary content to external backup
3. For production: Migrate to Supabase for cloud storage

---

## Troubleshooting

### Common Issues

**Problem**: Lost data after clearing browser  
**Solution**: Data is in localStorage. Avoid clearing browser data, or migrate to Supabase.

**Problem**: Can't see dark mode changes  
**Solution**: Refresh the page. Theme preference is saved in localStorage.

**Problem**: Budget alerts not showing  
**Solution**: Ensure budgets are set in "Manage Budget" before adding expenses.

**Problem**: Calendar not showing entries  
**Solution**: Ensure entries have valid dates in YYYY-MM-DD format.

**Problem**: Expenses not calculating correctly  
**Solution**: Check that expenses belong to the selected month.

### Clearing User Data

To reset your diary (WARNING: This deletes all data):
1. Open browser Developer Tools (F12)
2. Go to Application > Local Storage
3. Clear all items for this domain
4. Refresh the page

---

## Advanced Features

### Migrating to Production Database

For a real website deployment:

1. **Complete Supabase Setup** (see Database Setup section)
2. **Enable Row Level Security**:
   ```sql
   -- In Supabase SQL Editor
   CREATE POLICY "Users can only access own data"
   ON kv_store_85c8d415
   FOR ALL
   USING (auth.uid() = user_id);
   ```

3. **Update Authentication Flow**:
   - Uncomment Supabase auth calls in components
   - Replace localStorage user management
   - Add email verification

4. **Enable Social Login** (Optional):
   - Follow [Supabase Social Login Guide](https://supabase.com/docs/guides/auth/social-login/auth-google)
   - Configure OAuth providers in Supabase dashboard

### Custom Expense Categories

To add custom categories, edit `/components/ExpensesSection.tsx`:

```tsx
const CATEGORIES = [
  { id: 'CustomCategory', label: 'My Category', icon: '🎯' },
  // Add your categories here
];
```

### Export to PDF

Currently supports CSV export. For PDF reports, you can:
1. Use browser print (Ctrl+P) and select "Save as PDF"
2. Or implement a PDF library like `jspdf`

---

## Tips for Best Experience

1. **Daily Journaling**: Write consistently for best reflection
2. **Use Calendar View**: Visual overview helps track journaling habits
3. **Track Food Separately**: Breakfast/Lunch/Dinner breakdown reveals spending patterns
4. **Set Realistic Budgets**: Start with actual spending, then optimize
5. **Use Moods**: Helps identify emotional patterns over time
6. **Back Up Data**: Export expenses monthly, copy diary text
7. **Dark Mode at Night**: Easier on the eyes for evening journaling

---

## Privacy & Security

- **Local Storage**: Your data never leaves your device (current implementation)
- **User Isolation**: Each account has separate, private data
- **No Analytics**: No tracking or data collection
- **Open Source**: Review the code to see exactly what it does

---

## Support & Feedback

For issues or feature requests:
1. Check this guide first
2. Review the troubleshooting section
3. Examine browser console for errors (F12)

---

## Future Enhancements

Planned features:
- Cloud backup and sync
- Mobile apps (iOS/Android)
- AI-powered insights on mood patterns
- Expense categorization suggestions
- Sharing selected entries with friends
- Import/export full diary data
- Search and filter functionality
- Tags and categories for entries
- Attachment support (photos, documents)

---

## Version Information

- **Version**: 1.0.0
- **Last Updated**: December 2024
- **Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)

---

## Getting Started Checklist

- [ ] Create account or login
- [ ] Set theme preference (light/dark)
- [ ] Write first diary entry
- [ ] Set up expense budget
- [ ] Add first expense
- [ ] Explore all diary sections
- [ ] Check calendar view
- [ ] Export expense report

---

**Enjoy your Memory Diary! 📖💕✨**

Write freely, track mindfully, reflect deeply.
