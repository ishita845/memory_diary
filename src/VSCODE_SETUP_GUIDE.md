# 🚀 VS Code Setup Guide for Memory Diary

Complete step-by-step guide to set up, run, and deploy your Memory Diary application using Visual Studio Code.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Installing Dependencies](#installing-dependencies)
4. [Running the Application](#running-the-application)
5. [Project Structure](#project-structure)
6. [VS Code Extensions (Recommended)](#vs-code-extensions-recommended)
7. [Development Workflow](#development-workflow)
8. [Database Setup (Supabase)](#database-setup-supabase)
9. [Troubleshooting](#troubleshooting)
10. [Deployment](#deployment)

---

## 1. Prerequisites

### Required Software

**Install these before starting:**

1. **Node.js** (v18 or higher)
   - Download: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **Git**
   - Download: https://git-scm.com/
   - Verify installation:
     ```bash
     git --version
     ```

3. **Visual Studio Code**
   - Download: https://code.visualstudio.com/
   - Latest stable version recommended

---

## 2. Initial Setup

### Step 1: Open VS Code

1. Launch Visual Studio Code
2. Click `File` → `Open Folder`
3. Navigate to your Memory Diary project folder
4. Click `Select Folder`

### Step 2: Open Integrated Terminal

**Method 1:**
- Press `` Ctrl + ` `` (backtick) on Windows/Linux
- Press `` Cmd + ` `` on Mac

**Method 2:**
- Menu: `Terminal` → `New Terminal`

### Step 3: Verify Project Files

In the VS Code Explorer (left sidebar), you should see:
```
📁 memory-diary/
├── 📁 components/
├── 📁 styles/
├── 📁 supabase/
├── 📁 utils/
├── 📄 App.tsx
├── 📄 package.json
├── 📄 README.md
└── 📄 VSCODE_SETUP_GUIDE.md (this file)
```

---

## 3. Installing Dependencies

### Step 1: Install Node Modules

In the VS Code terminal, run:

```bash
npm install
```

**This will install:**
- React & React DOM
- TypeScript
- Tailwind CSS
- Lucide Icons
- Recharts (for charts)
- Supabase Client
- All other dependencies

**Expected output:**
```
added 500+ packages in 30s
```

### Step 2: Verify Installation

Check that `node_modules` folder was created:
```bash
ls node_modules
```

---

## 4. Running the Application

### Development Mode

**Start the development server:**

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Access the Application

1. Open your browser
2. Navigate to: `http://localhost:5173/`
3. You should see the Memory Diary login page! 🎉

### Stop the Server

Press `Ctrl + C` in the terminal

---

## 5. Project Structure

### Understanding the Codebase

```
📁 memory-diary/
│
├── 📁 components/              # React components
│   ├── AboutMe.tsx            # About Me section
│   ├── DailyEntries.tsx       # Daily diary with calendar
│   ├── DiaryCalendar.tsx      # Calendar component
│   ├── ExpensesSection.tsx    # Expense tracker
│   ├── FavoritesSection.tsx   # Favorites lists
│   ├── FreePagesSection.tsx   # Free journaling
│   ├── FutureMeSection.tsx    # Letters to future self
│   ├── LoginPage.tsx          # Authentication
│   ├── MoviesSection.tsx      # Movies tracker
│   ├── PeopleSection.tsx      # People to meet
│   ├── ReflectionsSection.tsx # Life reflections
│   ├── ShowsSection.tsx       # Shows tracker
│   ├── ThemeContext.tsx       # Dark/Light theme
│   └── 📁 ui/                 # UI components
│
├── 📁 styles/
│   └── globals.css            # Global styles & theme
│
├── 📁 supabase/
│   └── 📁 functions/
│       └── 📁 server/
│           ├── index.tsx      # Backend API routes
│           └── kv_store.tsx   # Database storage
│
├── 📁 utils/
│   └── 📁 supabase/
│       ├── client.tsx         # Supabase client
│       └── info.tsx           # Supabase config
│
├── 📄 App.tsx                 # Main app component
├── 📄 main.tsx                # App entry point
├── 📄 package.json            # Dependencies
├── 📄 tsconfig.json           # TypeScript config
├── 📄 vite.config.ts          # Vite config
└── 📄 tailwind.config.js      # Tailwind config
```

---

## 6. VS Code Extensions (Recommended)

### Essential Extensions

**Install these for better development experience:**

1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Quick React component snippets

2. **Tailwind CSS IntelliSense**
   - ID: `bradlc.vscode-tailwindcss`
   - Autocomplete for Tailwind classes

3. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`
   - Auto-format code on save

4. **ESLint**
   - ID: `dbaeumer.vscode-eslint`
   - JavaScript/TypeScript linting

5. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`
   - Auto rename paired HTML/JSX tags

### How to Install Extensions

**Method 1: VS Code Extensions Panel**
1. Click Extensions icon in sidebar (or `Ctrl+Shift+X`)
2. Search for extension name
3. Click `Install`

**Method 2: Command Palette**
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type: `Extensions: Install Extensions`
3. Search and install

### Recommended Settings

Create `.vscode/settings.json` in your project:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "tailwindCSS.experimental.classRegex": [
    ["className\\s*=\\s*['\"`]([^'\"`]*)['\"`]", "([^'\"`]*)"]
  ]
}
```

---

## 7. Development Workflow

### Daily Development Routine

**1. Open Project**
```bash
# Navigate to project folder
cd path/to/memory-diary

# Open in VS Code
code .
```

**2. Start Development Server**
```bash
npm run dev
```

**3. Make Changes**
- Edit files in VS Code
- Save changes (`Ctrl+S`)
- Browser auto-refreshes with changes

**4. Common Tasks**

**Adding a new component:**
```bash
# Create new file in components folder
touch components/NewComponent.tsx
```

**Checking for errors:**
```bash
# TypeScript type checking
npm run build

# Or use VS Code's built-in error checking
# Errors appear in Problems panel (Ctrl+Shift+M)
```

**Format code:**
```bash
# Format all files
npm run format

# Or use VS Code: Shift+Alt+F (Windows/Linux), Shift+Option+F (Mac)
```

### Git Workflow (Optional)

**Initialize Git repository:**
```bash
git init
git add .
git commit -m "Initial commit"
```

**Create .gitignore file:**
```
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
```

---

## 8. Database Setup (Supabase)

### Step 1: Create Supabase Account

1. Go to https://supabase.com
2. Click `Start your project`
3. Sign up with GitHub or email
4. Verify your email

### Step 2: Create New Project

1. Click `New Project`
2. Fill in:
   - **Name**: `memory-diary`
   - **Database Password**: (create strong password)
   - **Region**: Choose closest to you
3. Click `Create new project`
4. Wait 2-3 minutes for setup

### Step 3: Get API Credentials

1. In Supabase dashboard, click `Settings` (gear icon)
2. Click `API` in sidebar
3. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **Anon Public Key**: `eyJhbGc...`

### Step 4: Configure Your App

**Open `/utils/supabase/info.tsx` in VS Code:**

Replace with your values:
```tsx
export const projectId = "your-project-id"; // From URL: https://YOUR-PROJECT-ID.supabase.co
export const publicAnonKey = "your-anon-key"; // Paste your anon public key
```

**Example:**
```tsx
export const projectId = "abcdefghijklmnop";
export const publicAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
```

### Step 5: Enable Authentication (Optional)

1. In Supabase dashboard: `Authentication` → `Providers`
2. Enable `Email` provider
3. Configure email templates if desired

### Step 6: Test Connection

1. Restart your dev server (`Ctrl+C` then `npm run dev`)
2. Try adding an expense or diary entry
3. Data should now save to Supabase!

---

## 9. Troubleshooting

### Common Issues

#### Issue: `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

#### Issue: Port 5173 already in use

**Solution:**
```bash
# Kill process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

#### Issue: Module not found errors

**Solution:**
```bash
# Reinstall dependencies
npm install

# Or install specific missing package
npm install <package-name>
```

#### Issue: Theme toggle not working

**Solution:**
1. Clear browser cache (`Ctrl+Shift+Delete`)
2. Clear localStorage:
   - Open DevTools (`F12`)
   - Go to Application → Local Storage
   - Clear all items
3. Refresh page (`Ctrl+R`)

#### Issue: TypeScript errors

**Solution:**
```bash
# Check TypeScript version
npm list typescript

# Reinstall TypeScript
npm install typescript@latest --save-dev

# Restart VS Code TypeScript server
# Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

### VS Code Specific Issues

#### Issue: IntelliSense not working

**Solution:**
1. Reload window: `Ctrl+Shift+P` → `Reload Window`
2. Check extensions are enabled
3. Verify `tsconfig.json` exists

#### Issue: Prettier not formatting

**Solution:**
1. Install Prettier extension
2. Set as default formatter:
   - `Ctrl+Shift+P` → `Format Document With...`
   - Select `Prettier`
   - Check `Also format with Prettier`

---

## 10. Deployment

### Deploy to Vercel

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Login to Vercel**
```bash
vercel login
```

**Step 3: Deploy**
```bash
# From project root
vercel

# Follow prompts:
# Set up and deploy? Yes
# Which scope? (your account)
# Link to existing project? No
# Project name? memory-diary
# Directory? ./
# Override settings? No
```

**Step 4: Add Environment Variables**
```bash
# In Vercel dashboard:
# Settings → Environment Variables
# Add: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
```

**Step 5: Production Deploy**
```bash
vercel --prod
```

### Deploy to Netlify

**Step 1: Build the app**
```bash
npm run build
```

**Step 2: Install Netlify CLI**
```bash
npm install -g netlify-cli
```

**Step 3: Login and Deploy**
```bash
netlify login
netlify deploy

# Follow prompts, then:
netlify deploy --prod
```

### Deploy to GitHub Pages

**Step 1: Install gh-pages**
```bash
npm install --save-dev gh-pages
```

**Step 2: Update package.json**
```json
{
  "homepage": "https://your-username.github.io/memory-diary",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

**Step 3: Deploy**
```bash
npm run deploy
```

---

## 🎯 Quick Reference Commands

### Daily Use
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Maintenance
```bash
npm install          # Install dependencies
npm update           # Update packages
npm outdated         # Check outdated packages
```

### Debugging
```bash
npm run dev -- --debug    # Start with debug mode
npm run build -- --debug  # Build with debug info
```

### VS Code Shortcuts
```
Ctrl+`          # Toggle terminal
Ctrl+Shift+P    # Command palette
Ctrl+P          # Quick file open
Ctrl+B          # Toggle sidebar
Ctrl+Shift+F    # Search in files
F5              # Start debugging
```

---

## 📝 Next Steps

After setup, you can:

1. ✅ Start writing diary entries
2. ✅ Track your expenses
3. ✅ Customize the theme
4. ✅ Add new features
5. ✅ Deploy to production

---

## 🆘 Getting Help

### Resources

- **React Documentation**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vite Guide**: https://vitejs.dev/guide/

### Community Support

- **VS Code Forum**: https://code.visualstudio.com/community
- **Stack Overflow**: Tag questions with `reactjs`, `typescript`, `tailwindcss`

---

## ✨ Tips for VS Code

### Keyboard Shortcuts to Master

```
Ctrl+D          # Select next occurrence
Ctrl+/          # Toggle comment
Alt+↑↓          # Move line up/down
Ctrl+Shift+K    # Delete line
Ctrl+Enter      # Insert line below
Alt+Click       # Multiple cursors
Ctrl+F          # Find
Ctrl+H          # Find and replace
```

### Snippets

Type these and press Tab:

- `rfc` → React Function Component
- `useState` → useState hook
- `useEffect` → useEffect hook
- `imp` → import statement

### Terminal Management

```
Ctrl+Shift+`    # New terminal
Ctrl+Shift+5    # Split terminal
Ctrl+PgUp/PgDn  # Switch between terminals
```

---

## 🎨 Customization Ideas

Once setup is complete, try:

1. **Change color scheme** in `/styles/globals.css`
2. **Add new diary sections** in `/components`
3. **Customize categories** in `ExpensesSection.tsx`
4. **Add new charts** using Recharts
5. **Implement search** for diary entries

---

## 🚀 You're All Set!

Your Memory Diary is now ready for development. Happy coding! 💜📖✨

**Quick Start Checklist:**
- [ ] Node.js installed
- [ ] VS Code installed
- [ ] Project opened in VS Code
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Extensions installed
- [ ] Supabase configured (optional)
- [ ] First entry created! 🎉

---

**Last Updated**: December 2024
**Version**: 1.0.0

For questions or issues, check the Troubleshooting section above.
