# 📖 Memory Diary - Your Personal Digital Journal

A beautiful, feature-rich personal diary application with expense tracking, dark mode, and stunning UI.

![Memory Diary](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4+-38B2AC?style=for-the-badge&logo=tailwind-css)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge)

---

## ✨ Features

### 📝 Diary Sections
- **Daily Diary** - Write daily entries with calendar view
- **About Me** - Personal information
- **Shows & Dramas** - Track shows you've watched
- **Movies** - Movie tracking and ratings
- **People to Meet** - Wishlist of people
- **Reflections** - Life lessons and reflections
- **Favorites** - Quick lists (songs, quotes, aesthetics)
- **Future Me** - Letters to your future self
- **Free Pages** - Unstructured journaling

### 💰 Expense Tracker
- Monthly expense tracking
- 8 categories with food breakdown
- Interactive charts (Pie & Bar)
- Budget management
- Overspending alerts
- CSV export

### 🎨 Design Features
- Beautiful pink-purple gradient (light mode)
- Stunning black & lavender theme (dark mode)
- Smooth animations and transitions
- Responsive mobile design
- Interactive calendar
- Mood and weather tracking

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

```bash
# Clone the repository (or download files)
git clone your-repo-url
cd memory-diary

# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser!

---

## 📚 Documentation

Comprehensive guides available:

- **[VS Code Setup Guide](VSCODE_SETUP_GUIDE.md)** - Complete setup instructions
- **[Setup Guide](SETUP_GUIDE.md)** - Features and usage guide
- **[Theme Toggle Guide](THEME_TOGGLE_GUIDE.md)** - Theme troubleshooting
- **[Theme Improvements](THEME_IMPROVEMENTS.md)** - Latest UI enhancements

---

## 🎯 Usage

### First Time Setup

1. **Run the app**: `npm run dev`
2. **Create account**: Enter username and password
3. **Start journaling**: Click "📖 Daily Diary"
4. **Set up expenses**: Go to "💰 Expenses" → "Manage Budget"
5. **Toggle theme**: Click moon 🌙 or sun ☀️ icon

### Daily Use

**Writing Entries:**
1. Click "Write About Today"
2. Select mood and weather
3. Write your thoughts
4. Save!

**Tracking Expenses:**
1. Click "Add New Expense"
2. Enter amount and category
3. Add description
4. Watch your budget!

**Calendar View:**
1. Go to Daily Diary
2. Click "Calendar View"
3. Click any date to see entries
4. Days with entries are highlighted!

---

## 🎨 Theme Toggle

**Features:**
- Click moon/sun icon to switch themes
- Smooth 300ms transitions
- Persists across sessions
- Auto-detects system preference

**Dark Mode Colors:**
- Pure black background (`#0a0a0f`)
- Lavender accents (`#b794f6`)
- Purple-tinted borders
- High contrast for readability

**Having issues?** See [THEME_TOGGLE_GUIDE.md](THEME_TOGGLE_GUIDE.md)

---

## 🗂️ Project Structure

```
memory-diary/
├── components/           # React components
│   ├── DailyEntries.tsx
│   ├── DiaryCalendar.tsx
│   ├── ExpensesSection.tsx
│   ├── ThemeContext.tsx
│   └── ...
├── styles/
│   └── globals.css      # Global styles & themes
├── supabase/
│   └── functions/       # Backend API
├── utils/
│   └── supabase/        # Database config
└── App.tsx              # Main app
```

---

## 🔧 Configuration

### Supabase Setup (Optional)

For cloud storage and real-time sync:

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy Project URL and Anon Key
4. Update `/utils/supabase/info.tsx`:
   ```tsx
   export const projectId = "your-project-id";
   export const publicAnonKey = "your-anon-key";
   ```

See [VSCODE_SETUP_GUIDE.md](VSCODE_SETUP_GUIDE.md) for detailed instructions.

---

## 🛠️ Development

### Available Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

### VS Code Extensions

Recommended for best experience:
- ES7+ React/Redux snippets
- Tailwind CSS IntelliSense
- Prettier
- ESLint

---

## 📊 Tech Stack

- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Charts**: Recharts
- **Backend**: Supabase (optional)
- **Build Tool**: Vite
- **State**: React Context

---

## 🐛 Troubleshooting

### Common Issues

**Theme not switching?**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- See [THEME_TOGGLE_GUIDE.md](THEME_TOGGLE_GUIDE.md)

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Module not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**More help?** Check [VSCODE_SETUP_GUIDE.md](VSCODE_SETUP_GUIDE.md) troubleshooting section.

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel
```

### Netlify

```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
npm run deploy
```

See [VSCODE_SETUP_GUIDE.md](VSCODE_SETUP_GUIDE.md) for detailed deployment instructions.

---

## 📱 Features Showcase

### Calendar View
- Medium-sized, perfect proportions
- Animated hover effects
- Entry count tooltips
- Visual states for today/selected/has-entries
- Monthly stats

### Expense Tracker
- Interactive pie chart
- 6-month trend analysis
- Budget vs actual comparison
- Food breakdown (breakfast/lunch/dinner)
- Overspending alerts

### Dark Theme
- Black & lavender color palette
- Smooth transitions
- Consistent across all components
- Beautiful gradients

---

## 💡 Tips

1. **Write daily** - Consistency builds the habit
2. **Use calendar view** - Visual overview helps
3. **Track food separately** - Reveals spending patterns
4. **Set realistic budgets** - Start with actual spending
5. **Use dark mode at night** - Easier on eyes
6. **Export data monthly** - Keep backups

---

## 🔒 Privacy & Security

- **Local Storage**: Data stored in your browser by default
- **User Isolation**: Each account has private data
- **No Tracking**: Zero analytics or data collection
- **Open Source**: Review the code yourself
- **Optional Cloud**: Supabase integration is optional

---

## 📈 Roadmap

Future enhancements:
- [ ] Cloud sync
- [ ] Mobile apps
- [ ] AI mood insights
- [ ] Search & filter
- [ ] Attachments support
- [ ] Data export (full backup)
- [ ] Tags & categories
- [ ] Sharing features

---

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

---

## 📄 License

This project is open source and available for personal use.

---

## 🎉 Getting Started

**Ready to start your journaling journey?**

1. Run `npm install`
2. Run `npm run dev`
3. Open http://localhost:5173
4. Create your account
5. Start writing! ✍️

**Need help?** Check the guides:
- [VS Code Setup](VSCODE_SETUP_GUIDE.md)
- [Features Guide](SETUP_GUIDE.md)
- [Theme Help](THEME_TOGGLE_GUIDE.md)

---

## ⭐ Star This Project

If you find this useful, consider giving it a star! It helps others discover it.

---

**Happy Journaling! 📖💜✨**

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Maintained by**: Your Name

For questions or support, check the documentation files or open an issue.