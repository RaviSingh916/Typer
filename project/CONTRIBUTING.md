# Contributing to TypePro

First off, thank you for considering contributing to TypePro! 🎉

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

**When filing a bug report, include:**
- Clear, descriptive title
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser/OS information

### ✨ Suggesting Features

Feature suggestions are welcome! Please provide:
- Clear use case
- Expected behavior
- Potential implementation ideas
- Why this would be valuable

### 🔧 Pull Requests

1. **Fork the repo** and create your branch from `main`
   ```bash
   git checkout -b feature/my-new-feature
   ```

2. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

3. **Test your changes**
   ```bash
   npm run dev      # Test locally
   npm run build    # Verify builds
   npm run typecheck # Check types
   npm run lint     # Check code quality
   ```

4. **Commit with clear messages**
   ```bash
   git commit -m "feat: add new challenge mode"
   ```

5. **Push and create PR**
   ```bash
   git push origin feature/my-new-feature
   ```

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/typepro.git

# Install dependencies
npm install

# Start dev server
npm run dev
```

## Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use functional components and hooks
- Keep components focused and reusable
- Comment complex logic

## Commit Convention

We use conventional commits:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

## Questions?

Feel free to open an issue labeled "question" if you need help!

Thank you for contributing! 🚀
