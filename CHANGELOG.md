# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial GitHub template setup
- RTL/LTR support with custom `useDirection()` hook
- 25+ pre-built responsive layouts
- Dark mode with `next-themes`
- Supabase authentication integration
- Comprehensive documentation
- GitHub Actions CI/CD workflows
- `.env.example` for environment configuration

### Features

#### RTL/LTR Support
- Custom `useDirection()` hook for direction management
- Toggle switch in user dropdown menu
- Automatic direction persistence in localStorage
- Works across all 25 layouts
- No page reload required

#### Layouts
- Layout 1-10: Various sidebar and header combinations
- Layout 11-20: Advanced dashboard layouts
- Layout 21-25: Specialized layouts

#### Authentication
- Email/Password authentication via Supabase
- Google OAuth integration
- Password reset flow
- Protected routes
- Session management

#### Developer Experience
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Vite for fast development
- Hot Module Replacement (HMR)

### Tech Stack
- React 19.1.1
- TypeScript 5.9.2
- Vite 7.1.3
- Tailwind CSS 4.1.12
- React Router 7.8.2
- Supabase (latest)
- Radix UI components
- Lucide React icons

---

## [1.0.0] - 2025-01-XX

### 🎉 Initial Release

First stable release of the Metronic React Starter Kit as a GitHub template.

#### Highlights
- Production-ready configuration
- 25+ responsive layouts
- RTL/LTR language support
- Dark mode theming
- Complete authentication system
- Comprehensive documentation
- CI/CD with GitHub Actions

---

## Version Format

- **Major.Minor.Patch** (e.g., 1.0.0)
- **Major**: Breaking changes
- **Minor**: New features (backward compatible)
- **Patch**: Bug fixes (backward compatible)

## Categories

- **Added**: New features
- **Changed**: Changes in existing functionality
- **Deprecated**: Soon-to-be removed features
- **Removed**: Removed features
- **Fixed**: Bug fixes
- **Security**: Security improvements

---

[Unreleased]: https://github.com/YOUR_USERNAME/metronic-react-starter-kit/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/YOUR_USERNAME/metronic-react-starter-kit/releases/tag/v1.0.0
