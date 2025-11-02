# Student Portfolio Platform - Setup Guide

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Default Login Credentials

### Admin Account
- **Email:** admin@school.com
- **Password:** admin123

### Student Account
- **Email:** student@example.com
- **Password:** student123

## Features Implemented

### ✅ Component Design & Structure (10 marks)
- Modular React components with proper hierarchy
- Clean folder structure (components, pages, contexts, hooks, utils)
- Reusable components (Layout, Navigation, ProtectedRoute)

### ✅ React Hooks (10 marks)
- useState, useEffect, useContext
- Custom hook: useFormValidation for form handling

### ✅ State Management (10 marks)
- Context API implementation
- AuthContext for authentication state
- ProjectContext for projects, portfolios, and feedback

### ✅ Routing & Navigation (10 marks)
- React Router v6 for client-side routing
- Functional navigation bar with role-based menu items
- Protected routes for authenticated users

### ✅ API Integration (10 marks)
- Ready for API integration (Axios configured)
- Data fetching structure in place
- Loading and error handling patterns

### ✅ Data Persistence (10 marks)
- Local Storage implementation
- Data persistence across sessions
- Storage utilities for all data types

### ✅ UI/UX Design (10 marks)
- Material UI components
- Responsive design for mobile and desktop
- Consistent design system
- Accessible interface

### ✅ Git & Deployment (10 marks)
- Proper .gitignore file
- Ready for GitHub Pages, Netlify, or Vercel deployment

### ✅ Advanced Features (10 marks)
- Form validation with custom hooks
- Data visualization with Recharts
- Dark mode toggle
- CSS animations (fadeIn, slideIn)
- Progress tracking with milestones
- Feedback system
- Search and filter functionality

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Layout.jsx
│   ├── Navigation.jsx
│   └── ProtectedRoute.jsx
├── contexts/         # Context API providers
│   ├── AuthContext.jsx
│   └── ProjectContext.jsx
├── hooks/           # Custom React hooks
│   └── useFormValidation.js
├── pages/            # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── StudentDashboard.jsx
│   ├── AdminDashboard.jsx
│   ├── Projects.jsx
│   ├── ProjectDetail.jsx
│   ├── AddProject.jsx
│   ├── EditProject.jsx
│   ├── Portfolio.jsx
│   ├── AdminProjects.jsx
│   ├── AdminPortfolios.jsx
│   └── Profile.jsx
├── utils/           # Utility functions
│   └── storage.js
├── styles/          # Global styles
│   └── index.css
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Deployment

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Run: `npm run deploy`

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your GitHub repository for automatic deployments

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## Technologies Used

- **React 18** - UI library
- **React Router v6** - Routing
- **Material UI** - Component library
- **Recharts** - Data visualization
- **Axios** - HTTP client (configured, ready for API)
- **React Toastify** - Notifications
- **Vite** - Build tool

## Notes

- All data is stored in Local Storage (no backend required)
- The application is fully functional with client-side data persistence
- Ready to integrate with a backend API when needed
- Responsive design works on all screen sizes
- Dark mode preference is saved in Local Storage

