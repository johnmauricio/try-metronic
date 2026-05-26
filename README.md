# Metronic React Starter Kit - GitHub Template

A production-ready React + TypeScript starter kit based on Metronic 9, featuring 25+ pre-built layouts, RTL/LTR support, dark mode, and modern tooling.

[![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.12-38bdf8.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7.1.3-646cff.svg)](https://vitejs.dev/)

## ✨ Features

- 🎨 **25+ Pre-built Layouts** - Dashboard layouts ready to use
- 🌍 **RTL/LTR Support** - Full right-to-left language support
- 🌙 **Dark Mode** - Built-in theme switching
- 🔐 **Supabase Auth** - Complete authentication system
- 🎯 **TypeScript** - Full type safety
- ⚡ **Vite** - Lightning fast HMR
- 🎨 **Tailwind CSS v4** - Latest utility-first CSS framework
- 📱 **Responsive** - Mobile-first design
- 🧩 **ReUI Components** - Modern React component library
- 🚀 **Production Ready** - Optimized build configuration

## 📦 What's Included

```
src/
├── assets/         # Static assets (images, fonts, etc.)
├── auth/           # Authentication logic and context
├── components/     # Reusable UI components
│   ├── layouts/    # 25+ layout components (layout-1 to layout-25)
│   └── ui/         # ReUI components (buttons, inputs, etc.)
├── config/         # Layout and menu configurations
├── hooks/          # Custom React hooks (useDirection, etc.)
├── lib/            # Utility functions and helpers
├── pages/          # Page components for each layout
├── providers/      # Context providers
├── routing/        # React Router configuration
└── styles/         # Global styles and Tailwind config
```

## 🚀 Quick Start

### 1. Use This Template

Click the **"Use this template"** button at the top of this repository to create a new repository from this template.

### 2. Clone Your Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 3. Install Dependencies

```bash
npm install --legacy-peer-deps
```

> **Note:** Use `--legacy-peer-deps` flag due to React 19 compatibility with some dependencies.

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration (Optional - for authentication)
VITE_SUPABASE_URL=https://your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# App Configuration
VITE_APP_NAME=My App
```

> **Note:** Authentication is optional. You can remove Supabase integration if not needed.

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to see your app.

## 🎨 Available Layouts

This starter kit includes 25 pre-configured layouts:

- **Layout 1-10**: Various sidebar and header combinations
- **Layout 11-20**: Advanced dashboard layouts
- **Layout 21-25**: Specialized layouts for different use cases

Preview all layouts by navigating to:
- `/layout-1`
- `/layout-2`
- ... and so on

## 🌍 RTL/LTR Support

Toggle between RTL (Right-to-Left) and LTR (Left-to-Right) modes:

1. Click the user avatar in the top-right corner
2. Toggle **"RTL Mode"** switch
3. The layout instantly flips direction

**How it works:**
- Custom `useDirection()` hook manages direction state
- Direction persists in localStorage
- Works across all 25 layouts automatically
- No page reload required

## 🌙 Dark Mode

Toggle dark mode:

1. Click the user avatar in the top-right corner
2. Toggle **"Dark Mode"** switch

Powered by `next-themes` with system preference detection.

## 🔐 Authentication (Optional)

### Setup Supabase Authentication

1. Create a [Supabase](https://supabase.com) account and project
2. Copy your project URL and API keys to `.env`
3. Create a demo user:

```bash
npm run create-demo-user
```

Default demo credentials:
- **Email:** demo@kt.com
- **Password:** demo123

### Features Included

- ✅ Email/Password authentication
- ✅ Google OAuth (configure in Supabase)
- ✅ Password reset flow
- ✅ Protected routes
- ✅ Session management

### Removing Authentication

If you don't need authentication:

1. Remove auth-related code from `src/auth/`
2. Update routing in `src/routing/app-routing.tsx`
3. Remove Supabase dependencies from `package.json`

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run create-demo-user` | Create Supabase demo user |

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.1.1 | UI framework |
| TypeScript | 5.9.2 | Type safety |
| Vite | 7.1.3 | Build tool |
| Tailwind CSS | 4.1.12 | Styling |
| React Router | 7.8.2 | Routing |
| Radix UI | Latest | Headless UI components |
| Lucide React | 0.541.0 | Icons |
| React Query | 5.85.5 | Data fetching |
| Formik | 2.4.6 | Form management |
| Supabase | Latest | Authentication (optional) |

## 📂 Project Structure

```
my-app/
├── public/               # Static files
│   └── media/           # Images, icons, flags, etc.
├── src/
│   ├── assets/          # Asset imports
│   ├── auth/            # Authentication logic
│   ├── components/      # React components
│   │   ├── layouts/     # Layout components (25+)
│   │   └── ui/          # Reusable UI components
│   ├── config/          # Configuration files
│   ├── hooks/           # Custom hooks
│   │   └── use-direction.ts  # RTL/LTR hook
│   ├── lib/             # Utilities
│   ├── pages/           # Page components
│   ├── providers/       # Context providers
│   ├── routing/         # Router configuration
│   ├── styles/          # Global styles
│   ├── App.tsx          # Root component
│   └── main.tsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite config
└── tailwind.config.ts   # Tailwind config
```

## 🎯 Customization

### Changing Default Layout

Edit `src/routing/app-routing.tsx` to set your default layout:

```typescript
<Route path="/" element={<Navigate to="/layout-1" replace />} />
```

### Adding New Pages

1. Create a new page in `src/pages/`
2. Add route in `src/routing/app-routing.tsx`
3. Update navigation in layout config files

### Customizing Theme

Edit `src/styles/globals.css` for theme customization:

```css
@theme {
  --color-primary: /* your color */;
  --color-secondary: /* your color */;
}
```

### Creating Custom Layouts

1. Copy an existing layout from `src/components/layouts/`
2. Modify components to fit your needs
3. Create corresponding config in `src/config/`
4. Add routes in `src/routing/app-routing.tsx`

## 📖 Documentation

- **Metronic Docs**: [https://docs.keenthemes.com/metronic-react](https://docs.keenthemes.com/metronic-react)
- **ReUI Components**: [https://reui.io](https://reui.io)
- **Tailwind CSS**: [https://tailwindcss.com](https://tailwindcss.com)
- **React Router**: [https://reactrouter.com](https://reactrouter.com)
- **Supabase**: [https://supabase.com/docs](https://supabase.com/docs)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is based on [Metronic](https://keenthemes.com/metronic) by KeenThemes.

Please refer to Metronic's license terms for usage rights and restrictions.

## 🆘 Support

- **Documentation**: [https://docs.keenthemes.com/metronic-react](https://docs.keenthemes.com/metronic-react)
- **Email**: support@keenthemes.com
- **GitHub Issues**: For bugs and feature requests

## ⭐ Star This Repository

If you find this template useful, please give it a star! It helps others discover this project.

## 🙏 Acknowledgments

- [Metronic](https://keenthemes.com/metronic) - Base template
- [ReUI](https://github.com/keenthemes/reui) - Component library
- [Tailwind CSS](https://tailwindcss.com) - CSS framework
- [Vite](https://vitejs.dev) - Build tool
- [Supabase](https://supabase.com) - Authentication backend

---

**Built with ❤️ using Metronic, React, and Tailwind CSS**
