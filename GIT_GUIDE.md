# Git Commands for SKTravel Project

Complete guide for committing and pushing your SKTravel project to GitHub.

## 🚀 Initial Setup (First Time)

### 1. Initialize Git Repository (if not already done)
```bash
git init
```

### 2. Add All Files
```bash
git add .
```

### 3. Create Initial Commit
```bash
git commit -m "feat: initial commit - complete bus booking system

- Add comprehensive bus booking platform for India
- Include 25+ major Indian cities and routes
- Implement search, booking, and management features
- Add responsive design with Bootstrap + Tailwind
- Include realistic pricing in Indian Rupees
- Add 25+ bus operators and route combinations
- Implement TypeScript interfaces and data structures
- Add comprehensive documentation and setup guides"
```

### 4. Create GitHub Repository
1. Go to [GitHub.com](https://github.com)
2. Click "New Repository"
3. Name it `sktravel`
4. Don't initialize with README (we already have one)
5. Click "Create Repository"

### 5. Connect Local to GitHub
```bash
# Your actual repository URL
git remote add origin https://github.com/iamvivek1/sk_travel_app.git
git branch -M main
git push -u origin main
```

## 📝 Regular Commit Workflow

### Check Status
```bash
git status
```

### Add Changes
```bash
# Add all changes
git add .

# Or add specific files
git add src/app/page.tsx
git add README.md
```

### Commit Changes
```bash
# Use conventional commit format
git commit -m "type(scope): description"

# Examples:
git commit -m "feat(booking): add seat selection functionality"
git commit -m "fix(search): resolve date picker validation issue"
git commit -m "docs(readme): update installation instructions"
git commit -m "style(homepage): improve responsive design"
```

### Push to GitHub
```bash
git push origin main
```

## 🏷️ Commit Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(search): add filter by bus type` |
| `fix` | Bug fix | `fix(booking): resolve payment validation` |
| `docs` | Documentation | `docs(readme): add deployment guide` |
| `style` | Code style changes | `style(navbar): improve mobile layout` |
| `refactor` | Code refactoring | `refactor(data): optimize bus data structure` |
| `test` | Adding tests | `test(booking): add unit tests for validation` |
| `chore` | Maintenance | `chore(deps): update dependencies` |

## 🌿 Branching Strategy

### Create Feature Branch
```bash
git checkout -b feature/payment-integration
```

### Work on Feature
```bash
# Make changes
git add .
git commit -m "feat(payment): add razorpay integration"
```

### Push Feature Branch
```bash
git push origin feature/payment-integration
```

### Create Pull Request
1. Go to GitHub repository
2. Click "Compare & pull request"
3. Add description and submit

### Merge and Cleanup
```bash
# Switch back to main
git checkout main

# Pull latest changes
git pull origin main

# Delete feature branch
git branch -d feature/payment-integration
```

## 📋 Pre-Commit Checklist

Before committing, ensure:
- [ ] Code compiles without errors
- [ ] All TypeScript types are correct
- [ ] Responsive design works on mobile
- [ ] No console errors in browser
- [ ] Screenshots are updated if UI changed
- [ ] Documentation is updated if needed

## 🔄 Updating Your Fork

If you forked the repository:

```bash
# Add upstream remote
git remote add upstream https://github.com/original-owner/sktravel.git

# Fetch upstream changes
git fetch upstream

# Merge upstream changes
git checkout main
git merge upstream/main

# Push updated main to your fork
git push origin main
```

## 🚨 Common Git Issues

### Merge Conflicts
```bash
# When conflicts occur
git status  # See conflicted files
# Edit files to resolve conflicts
git add .
git commit -m "resolve: merge conflicts in booking component"
```

### Undo Last Commit
```bash
# Undo commit but keep changes
git reset --soft HEAD~1

# Undo commit and discard changes
git reset --hard HEAD~1
```

### Change Last Commit Message
```bash
git commit --amend -m "new commit message"
```

### Stash Changes
```bash
# Save work in progress
git stash

# Apply stashed changes
git stash pop
```

## 📊 Viewing History

```bash
# View commit history
git log --oneline

# View changes in last commit
git show

# View changes between commits
git diff HEAD~1 HEAD
```

## 🏆 Best Practices

### Commit Messages
- Use present tense ("add feature" not "added feature")
- Keep first line under 50 characters
- Add detailed description if needed
- Reference issues: "fixes #123"

### Commit Frequency
- Commit often with small, logical changes
- Each commit should represent one complete change
- Don't commit broken code to main branch

### File Management
- Use `.gitignore` for build files and secrets
- Don't commit `node_modules/` or `.env` files
- Include all necessary files for others to run project

## 🎯 Ready to Push Commands

Here are the exact commands to push your current project:

```bash
# Check current status
git status

# Add all files
git add .

# Commit with descriptive message
git commit -m "feat: complete Indian bus booking platform

- Implement comprehensive bus search and booking system
- Add 25+ Indian cities with realistic routes and pricing
- Include responsive design with Bootstrap and Tailwind
- Add TypeScript interfaces and proper data structures
- Include 9 screenshots showcasing all features
- Add comprehensive documentation and setup guides
- Support Standard, Deluxe, and Luxury bus categories
- Include real Indian bus operators and route timings"

# Push to GitHub
git push origin main
```

## 📞 Need Help?

- **Git Documentation**: [git-scm.com](https://git-scm.com/doc)
- **GitHub Guides**: [guides.github.com](https://guides.github.com)
- **Interactive Git Tutorial**: [learngitbranching.js.org](https://learngitbranching.js.org)

---

**Happy Git-ing! 🎉**