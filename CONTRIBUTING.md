# Contributing to SKTravel

Thank you for your interest in contributing to SKTravel! This document provides guidelines and information for contributors.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/sk_travel_app.git
   cd sk_travel_app
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Running the Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build
npm start
```

## 📝 Code Style Guidelines

### TypeScript
- Use TypeScript for all new files
- Define proper interfaces for data structures
- Use meaningful variable and function names

### React Components
- Use functional components with hooks
- Follow the existing component structure
- Keep components focused and reusable

### Styling
- Use Bootstrap classes for consistent styling
- Follow the existing design patterns
- Ensure responsive design for all screen sizes

### File Organization
```
src/
├── app/           # Next.js app router pages
├── components/    # Reusable React components
└── data/          # Static data and interfaces
```

## 🎯 Areas for Contribution

### High Priority
- [ ] Payment gateway integration
- [ ] User authentication system
- [ ] Real-time bus tracking
- [ ] Email/SMS notifications

### Medium Priority
- [ ] Advanced search filters
- [ ] Bus operator reviews and ratings
- [ ] Multi-language support (Hindi, Tamil, etc.)
- [ ] Accessibility improvements

### Low Priority
- [ ] Dark mode theme
- [ ] Progressive Web App (PWA) features
- [ ] Social media integration
- [ ] Analytics dashboard

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to Reproduce**: Detailed steps to reproduce the bug
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Screenshots**: If applicable
6. **Environment**: Browser, OS, device type

## ✨ Feature Requests

For new features, please provide:

1. **Problem Statement**: What problem does this solve?
2. **Proposed Solution**: How should it work?
3. **User Stories**: Who benefits and how?
4. **Mockups/Wireframes**: Visual representation if applicable

## 🔄 Pull Request Process

1. **Update Documentation**: Update README.md if needed
2. **Add Tests**: Include tests for new functionality
3. **Follow Code Style**: Ensure code follows project conventions
4. **Write Clear Commits**: Use descriptive commit messages
5. **Update Screenshots**: Add new screenshots if UI changes

### Commit Message Format
```
type(scope): description

Examples:
feat(booking): add seat selection functionality
fix(search): resolve date picker validation issue
docs(readme): update installation instructions
```

### Pull Request Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] All tests pass

## Screenshots
Include screenshots for UI changes
```

## 🧪 Testing Guidelines

### Manual Testing
- Test on different screen sizes
- Verify all user flows work correctly
- Check browser compatibility

### Automated Testing (Future)
- Write unit tests for utilities
- Add integration tests for key flows
- Ensure good test coverage

## 📚 Resources

### Project Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Indian Bus Industry
- [RedBus](https://www.redbus.in/) - Market leader reference
- [MakeMyTrip Bus](https://www.makemytrip.com/bus-booking/) - Feature inspiration
- [AbhiBus](https://www.abhibus.com/) - UI/UX reference

## 🤝 Code of Conduct

### Our Standards
- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Maintain professional communication

### Unacceptable Behavior
- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Spam or off-topic discussions

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For questions and general discussion
- **Email**: [your-email@example.com] for private matters

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Special mentions for outstanding contributions

Thank you for contributing to SKTravel! 🚌✨