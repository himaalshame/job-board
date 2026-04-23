# 🎯 Job Board

A modern, responsive Job Board application built with React and Vite. Search and save remote jobs from various companies worldwide.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.0-06B6D4?logo=tailwindcss)
![React Router](https://img.shields.io/badge/React%20Router-6.21.0-CA4245?logo=react-router)

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Getting Started](#-getting-started)
- [📁 Project Structure](#-project-structure)
- [🔐 Authentication System](#-authentication-system)
- [🔌 API Integration](#-api-integration)
- [🗺️ Roadmap](#️-roadmap)
- [🤝 Contributing](#-contributing)

---

## ✨ Features

### ✅ Implemented

| Feature | Description |
|---------|-------------|
| 🔍 **Job Search** | Search jobs by title, company, or keywords |
| 📍 **Location Filter** | Filter jobs by location (Remote, Cairo, London, etc.) |
| 💼 **Job Type Filter** | Filter by Full-time, Part-time, Contract, Freelance |
| 🔖 **Save Jobs** | Save favorite jobs to personal list (requires login) |
| 🔐 **User Auth** | Register/Login with localStorage persistence |
| 📱 **Responsive Design** | Fully responsive for mobile, tablet, and desktop |
| 🎨 **Modern UI** | Clean design with Tailwind CSS |
| ⚡ **Fast Performance** | Built with Vite for lightning-fast HMR |
| 🔔 **Toast Notifications** | User-friendly feedback with react-hot-toast |
| 📄 **Job Details** | Detailed view for each job posting |

---

## 🛠️ Tech Stack

### Core
- **React** 18.2.0 - UI Library
- **Vite** 5.0.0 - Build Tool
- **React Router DOM** 6.21.0 - Navigation


### State Management
- **React Context API** - Authentication state
- **localStorage** - Data persistence

### Utilities
- **react-hot-toast** - Notifications
- **React Icons** (via SVG) - Icon system


---

## 📁 Project Structure

```
Job Board/
├── 📁 public/
│   └── index.html
├── 📁 src/
│   ├── 📁 components/
│   │   ├── Filters.jsx          # Search & filter inputs
│   │   ├── JobCard.jsx          # Job card component
│   │   ├── Navbar.jsx           # Navigation bar
│   │   └── PaginationData.jsx   # Pagination controls
│   │
│   ├── 📁 context/
│   │   └── AuthContext.jsx      # Authentication context
│   │
│   ├── 📁 pages/
│   │   ├── Jobs.jsx             # Home - Job listings
│   │   ├── JobDetails.jsx       # Single job details
│   │   ├── Saved.jsx            # Saved jobs page
│   │   ├── Login.jsx            # Login page
│   │   └── Register.jsx         # Registration page
│   │
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # App entry point
│   └── index.css                # Global styles
│
├── tailwind.config.js           # Tailwind configuration
├── vite.config.js               # Vite configuration
└── README.md                    # This file
```

---

## 🔐 Authentication System

### How It Works

The app uses a lightweight authentication system with **localStorage**:

| Storage Key | Purpose |
|-------------|---------|
| `users` | Array of registered users |
| `currentUser` | Logged in user data |
| `isAuthenticated` | Auth state (true/false) |
| `savedJobs` | User's saved jobs |

### User Object Structure

```javascript
{
  id: "1234567890",
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password", // Note: Currently plain text (dev only)
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

### Protected Routes

- `/saved` - Requires authentication
- `/login` & `/register` - Redirects authenticated users to home

### Usage in Components

```jsx
import { useAuth } from '../context/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated, login, logout, register } = useAuth();
  
  // Use auth functions...
};
```

---

## 🔌 API Integration

### Remotive API

The app fetches remote jobs from [Remotive.com API](https://remotive.com/api/remote-jobs):

```javascript
GET https://remotive.com/api/remote-jobs
```


## 🗺️ Roadmap

### 🚧 In Progress
- [ ] Application tracking system
- [ ] User profile management

### 📋 Planned Features

#### 🔐 Authentication Enhancements
- [ ] Password hashing (bcrypt)
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Social login (Google, LinkedIn, GitHub)
- [ ] JWT token-based auth (replace localStorage)
- [ ] Remember me functionality

#### 👤 User Features
- [ ] User profile page with avatar upload
- [ ] Resume/CV upload
- [ ] Job application history
- [ ] Cover letter builder
- [ ] Skills assessment tests

#### 🔍 Job Features
- [ ] Advanced search filters
  - [ ] Salary range filter
  - [ ] Experience level filter
  - [ ] Company size filter
  - [ ] Tech stack filter
- [ ] Job alerts/notifications
- [ ] Similar jobs recommendations
- [ ] Company reviews & ratings
- [ ] Salary insights

#### 💼 Employer Features
- [ ] Employer dashboard
- [ ] Post new job listings
- [ ] Manage applications
- [ ] Candidate messaging
- [ ] Analytics dashboard

#### 🎨 UI/UX Improvements
- [ ] Dark mode toggle
- [ ] Skeleton loading states
- [ ] Smooth page transitions (Framer Motion)
- [ ] Infinite scroll for jobs
- [ ] Compare jobs side-by-side

#### 🔧 Technical Improvements
- [ ] TypeScript migration
- [ ] Unit tests (Jest + React Testing Library)
- [ ] E2E tests (Cypress/Playwright)
- [ ] PWA support
- [ ] Offline mode
- [ ] Docker containerization
- [ ] CI/CD pipeline

#### 🌍 Backend Integration (Future)
- [ ] Node.js/Express backend
- [ ] MongoDB/PostgreSQL database
- [ ] Redis for caching
- [ ] Real-time notifications (Socket.io)
- [ ] Email service integration

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---



