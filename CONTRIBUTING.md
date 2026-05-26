# Contributing to Metronic React Starter Kit

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## 🚀 Getting Started

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/metronic-react-starter-kit.git
   cd metronic-react-starter-kit
   ```

3. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Development Workflow

### Making Changes

1. **Run the development server**
   ```bash
   npm run dev
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic
   - Test your changes thoroughly

3. **Run linter**
   ```bash
   npm run lint
   ```

4. **Format your code**
   ```bash
   npm run format
   ```

5. **Build to ensure no errors**
   ```bash
   npm run build
   ```

### Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Format
<type>(<scope>): <subject>

# Examples
feat(layout): add new sidebar layout option
fix(auth): resolve login redirect issue
docs(readme): update installation instructions
style(ui): improve button hover states
refactor(hooks): optimize useDirection hook
test(auth): add unit tests for login flow
chore(deps): update dependencies
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

### Commit Examples

```bash
git commit -m "feat(rtl): add RTL support to all layouts"
git commit -m "fix(dropdown): resolve menu positioning in RTL mode"
git commit -m "docs(readme): add RTL configuration guide"
```

## 🎯 What to Contribute

### High Priority

- 🐛 **Bug Fixes** - Fix existing issues
- 📚 **Documentation** - Improve README, add guides
- ♿ **Accessibility** - Improve a11y compliance
- 🌍 **Internationalization** - Add new language support
- 🎨 **New Layouts** - Add layout variations

### Welcome Contributions

- ✨ New features
- 🔧 Code improvements
- 🧪 Tests
- 📖 Examples
- 🎨 UI/UX improvements

### Please Avoid

- ❌ Major architectural changes without discussion
- ❌ Adding heavy dependencies
- ❌ Breaking changes without migration path
- ❌ Removing existing features

## 🔍 Code Review Process

1. **Submit a Pull Request**
   - Provide clear description
   - Reference related issues
   - Include screenshots for UI changes
   - Ensure CI passes

2. **Code Review**
   - Maintainers will review your PR
   - Address feedback promptly
   - Make requested changes

3. **Merge**
   - Once approved, your PR will be merged
   - Your contribution will be credited

## 📋 Pull Request Template

```markdown
## Description
<!-- Describe your changes -->

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
<!-- Link related issues: Fixes #123 -->

## Screenshots (if applicable)
<!-- Add screenshots for UI changes -->

## Checklist
- [ ] My code follows the project's code style
- [ ] I have performed a self-review
- [ ] I have commented my code where needed
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have tested my changes
```

## 🧪 Testing

Currently, this project doesn't have automated tests. Contributions to add testing infrastructure are welcome!

**Manual Testing Checklist:**
- [ ] Feature works as expected
- [ ] No console errors
- [ ] Works in Chrome, Firefox, Safari
- [ ] Responsive on mobile/tablet/desktop
- [ ] Works in both light and dark modes
- [ ] Works in both LTR and RTL modes

## 💬 Questions?

- 📧 **Email**: support@keenthemes.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/YOUR_USERNAME/metronic-react-starter-kit/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/YOUR_USERNAME/metronic-react-starter-kit/discussions)

## 📜 Code of Conduct

### Our Standards

- ✅ Be respectful and inclusive
- ✅ Welcome newcomers
- ✅ Accept constructive criticism
- ✅ Focus on what's best for the community
- ❌ No harassment or trolling
- ❌ No spam or self-promotion

## 🙏 Recognition

Contributors will be recognized in:
- Project README
- Release notes
- Contributors page

Thank you for contributing! 🎉
