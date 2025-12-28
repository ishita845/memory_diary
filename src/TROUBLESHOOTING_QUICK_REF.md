# 🆘 Troubleshooting Quick Reference

**Fast solutions to common issues**

---

## 🌓 Theme Toggle Not Working

### Quick Fixes (Try in order)

**1. Hard Refresh**
```
Windows/Linux: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

**2. Clear Browser Storage**
```
1. Press F12
2. Application → Local Storage → (your site)
3. Delete "diaryTheme"
4. Refresh
```

**3. Clear All Cache**
```
1. Ctrl + Shift + Delete
2. Select "Cached images and files"
3. Click "Clear data"
4. Restart browser
```

**4. Verify Code**
```tsx
// In ThemeContext.tsx, should have:
document.documentElement.classList.toggle('dark', theme === 'dark');

// NOT:
document.documentElement.setAttribute('data-theme', theme);
```

---

## ⚙️ npm install Fails

**Quick Fixes:**

```bash
# Option 1: Clear and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Option 2: Use different registry
npm install --registry=https://registry.npmjs.org/

# Option 3: Update npm
npm install -g npm@latest
npm install
```

---

## 🚫 Port Already in Use

**Quick Fixes:**

```bash
# Option 1: Use different port
npm run dev -- --port 3000

# Option 2: Kill process (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Option 3: Kill process (Mac/Linux)
lsof -ti:5173 | xargs kill -9

# Option 4: Restart computer 😅
```

---

## 📦 Module Not Found

**Quick Fixes:**

```bash
# Reinstall all dependencies
npm install

# Install specific missing module
npm install <module-name>

# Check package.json has correct dependencies
cat package.json

# Restart VS Code TypeScript Server
# Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

---

## 🎨 Dark Mode Not Showing

**Checklist:**

```tsx
// 1. Check HTML has dark class
console.log(document.documentElement.classList.contains('dark'));

// 2. Check localStorage
console.log(localStorage.getItem('diaryTheme'));

// 3. Verify component has dark: classes
<div className="bg-white dark:bg-black">
  // ❌ Missing dark: class won't work
  // ✅ Has dark: class will work
</div>

// 4. Restart dev server
Ctrl+C
npm run dev
```

---

## 📅 Calendar Not Showing

**Quick Checks:**

```bash
# 1. Verify DiaryCalendar.tsx exists
ls components/DiaryCalendar.tsx

# 2. Check import in DailyEntries.tsx
grep "DiaryCalendar" components/DailyEntries.tsx

# 3. Clear browser cache
Ctrl+Shift+Delete

# 4. Check console for errors
F12 → Console tab
```

---

## 📊 Charts Not Rendering

**Quick Fixes:**

```bash
# 1. Verify recharts is installed
npm list recharts

# 2. Reinstall recharts
npm uninstall recharts
npm install recharts

# 3. Check data exists
console.log(categoryData);

# 4. Verify ResponsiveContainer
# Must have width and height
<ResponsiveContainer width="100%" height={250}>
```

---

## 💾 Data Not Persisting

**Checklist:**

```tsx
// 1. Check localStorage is enabled
try {
  localStorage.setItem('test', 'test');
  localStorage.removeItem('test');
  console.log('✅ localStorage works');
} catch (e) {
  console.log('❌ localStorage blocked');
}

// 2. Check not in Private/Incognito mode

// 3. Verify save function
const currentUser = localStorage.getItem('currentUser');
console.log('Current user:', currentUser);

// 4. Check browser permissions
Settings → Privacy → Site Settings → Cookies
```

---

## 🔴 TypeScript Errors

**Quick Fixes:**

```bash
# 1. Restart TS Server
# Ctrl+Shift+P → "TypeScript: Restart TS Server"

# 2. Check TypeScript version
npm list typescript

# 3. Reinstall TypeScript
npm install typescript@latest --save-dev

# 4. Delete and recreate tsconfig.json
rm tsconfig.json
npx tsc --init

# 5. Restart VS Code
Ctrl+Shift+P → "Reload Window"
```

---

## 🖥️ VS Code Issues

### IntelliSense Not Working

```bash
# 1. Reload window
Ctrl+Shift+P → "Reload Window"

# 2. Check extensions enabled
Ctrl+Shift+X → Verify extensions

# 3. Restart VS Code completely
Close all windows → Reopen

# 4. Clear VS Code cache
Close VS Code
# Delete: ~/.vscode (Mac/Linux) or %APPDATA%\Code (Windows)
Restart VS Code
```

### Prettier Not Formatting

```bash
# 1. Install Prettier extension
Ctrl+Shift+X → Search "Prettier"

# 2. Set as default formatter
Ctrl+Shift+P → "Format Document With..."
Select "Prettier" → Check "Also format with Prettier"

# 3. Enable format on save
File → Preferences → Settings
Search "format on save" → Check box

# 4. Format manually
Shift+Alt+F (Windows/Linux)
Shift+Option+F (Mac)
```

---

## 🌐 Deployment Issues

### Vercel Deploy Fails

```bash
# 1. Verify build works locally
npm run build

# 2. Check vercel.json config (if exists)
cat vercel.json

# 3. Clear Vercel cache
vercel --force

# 4. Check logs
vercel logs <deployment-url>
```

### Netlify Deploy Fails

```bash
# 1. Build locally
npm run build

# 2. Check dist/ folder created
ls dist/

# 3. Test build
npm run preview

# 4. Check netlify.toml (if exists)
cat netlify.toml
```

---

## 🔍 Debugging Tools

### Browser Console

```javascript
// Check theme
console.log('Theme:', localStorage.getItem('diaryTheme'));
console.log('Has dark class:', document.documentElement.classList.contains('dark'));

// Check user
console.log('User:', localStorage.getItem('currentUser'));

// Check entries
console.log('Entries:', JSON.parse(localStorage.getItem('testuser_dailyEntries') || '[]'));

// Check expenses
console.log('Expenses:', JSON.parse(localStorage.getItem('testuser_expenses') || '[]'));
```

### React DevTools

```
1. Install React DevTools extension
2. F12 → Components tab
3. Inspect component state
4. Verify props and context
```

---

## 🚨 Emergency Reset

**Nuclear Option - Resets Everything**

```bash
# 1. Delete all node modules
rm -rf node_modules package-lock.json

# 2. Clear npm cache
npm cache clean --force

# 3. Reinstall
npm install

# 4. Clear browser data
# F12 → Application → Clear site data

# 5. Restart everything
# Close browser, VS Code, terminal
# Reboot computer
# Reopen and try again
```

---

## 📱 Browser-Specific Issues

### Chrome/Edge
```
Clear Site Data: F12 → Application → Clear storage
Hard Refresh: Ctrl+Shift+R
```

### Firefox
```
Clear Cookies: Ctrl+Shift+Delete → Cookies
Hard Refresh: Ctrl+F5
```

### Safari
```
Clear Cache: Cmd+Option+E
Hard Refresh: Cmd+Shift+R
```

---

## 🎯 Quick Diagnostics

**Run this checklist:**

```bash
# 1. Check Node.js
node --version    # Should be 18+

# 2. Check npm
npm --version     # Should be 9+

# 3. Check dependencies
npm list          # Should show all packages

# 4. Check for errors
npm run dev       # Should start without errors

# 5. Check localhost
curl http://localhost:5173    # Should return HTML
```

---

## 💡 Prevention Tips

**Avoid issues by:**

1. ✅ Keep Node.js updated
2. ✅ Run `npm install` after pulling code
3. ✅ Clear cache regularly
4. ✅ Use recommended VS Code extensions
5. ✅ Don't edit `node_modules/`
6. ✅ Commit `package-lock.json`
7. ✅ Test in multiple browsers
8. ✅ Check console for errors

---

## 📞 Still Stuck?

**Check these docs:**

1. [VSCODE_SETUP_GUIDE.md](VSCODE_SETUP_GUIDE.md) - Detailed setup
2. [THEME_TOGGLE_GUIDE.md](THEME_TOGGLE_GUIDE.md) - Theme issues
3. [SETUP_GUIDE.md](SETUP_GUIDE.md) - General troubleshooting
4. [QUICK_START_CHECKLIST.md](QUICK_START_CHECKLIST.md) - Verify setup

**Last Resort:**
```bash
# Start completely fresh
1. Backup your code
2. Delete project folder
3. Re-download/clone
4. npm install
5. npm run dev
```

---

## 🎓 Common Error Messages

### "Cannot find module"
```bash
Solution: npm install <module-name>
```

### "Port 5173 already in use"
```bash
Solution: npm run dev -- --port 3000
```

### "EACCES permission denied"
```bash
Solution: sudo npm install (Mac/Linux)
Solution: Run terminal as administrator (Windows)
```

### "React is not defined"
```bash
Solution: Add "import React from 'react';" at top of file
```

### "localStorage is not defined"
```bash
Solution: Check not in server-side code
Solution: Wrap in typeof window !== 'undefined'
```

---

**Pro Tip:** Most issues are solved by clearing cache and restarting! 🔄

**Remember:** Google the error message + "react" or "vite" for more help! 🔍

---

**Quick Command Reference:**

```bash
npm install              # Install dependencies
npm run dev              # Start dev server
npm run build            # Build for production
Ctrl+C                   # Stop server
Ctrl+Shift+R             # Hard refresh browser
F12                      # Open DevTools
Ctrl+Shift+Delete        # Clear browser data
```

---

**Last Updated**: December 2024  
**For detailed help**: See full documentation files
