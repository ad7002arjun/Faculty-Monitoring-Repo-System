# Faculty Repository

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://dsbs.netlify.app)
[![React](https://img.shields.io/badge/React-18+-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-green)](https://supabase.com/)

## 📖 Description

**Faculty Repository** is a comprehensive web portal designed specifically for academic institutions to streamline faculty management and administrative processes. This platform serves as a centralized hub where faculty members can efficiently manage their academic and research activities, while Heads of Departments (HODs) can track faculty performance and generate detailed reports.

The system is built with a strong emphasis on usability, security, and scalability, making it suitable for educational institutions of all sizes. Whether you're managing publications, research projects, workshops, or student supervision, Faculty Repository provides an intuitive interface to handle all academic administrative tasks seamlessly.

## ✨ Features

### 🎯 Core Functionalities

- **📊 Faculty Dashboard**: Comprehensive dashboard for faculty members to manage all their academic and research data in one place
- **🔬 Research Management**: Upload and organize publications, patents, research papers, and other scholarly works
- **🎓 FDP/Workshops/Awards Tracking**: Keep track of Faculty Development Programs, workshops attended, and awards received
- **📅 Timetable Management**: Upload and manage class schedules and academic timetables
- **👥 Student Project Supervision**: Manage and track student projects under supervision
- **🔐 Role-based Access Control**: Secure access levels for different user types (Faculty, HODs, Administrators)
- **📁 File Upload Support**: Robust file management system for documents and media
- **⚡ Real-time Editing**: Live updates and modifications with instant feedback
- **💬 Modal Editing & Confirmation Dialogs**: User-friendly interfaces for data modification
- **📱 Responsive Design**: Clean, modern UI that works seamlessly across all devices
- **📈 Analytics & Reporting**: Generate comprehensive reports for department-wide insights

### 🎨 User Experience

- **Modern Interface**: Built with React and Tailwind CSS for a contemporary look and feel
- **Intuitive Navigation**: Easy-to-use interface designed with faculty workflow in mind
- **Fast Performance**: Optimized for speed with efficient state management
- **Accessibility**: Designed to be accessible to users with different abilities

## 🛠️ Tech Stack

### Frontend
- **React** - Modern JavaScript library for building user interfaces
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **shadcn/ui** - High-quality, accessible UI components

### Backend
- **Supabase** - Complete backend solution providing:
  - PostgreSQL database
  - Authentication and user management
  - File storage and CDN
  - Real-time subscriptions
  - API generation

### Additional Libraries
- **React Query** - Powerful data synchronization and state management
- **Lucide React** - Beautiful, customizable icon library
- **Recharts** - Composable charting library for analytics and data visualization

## 🚀 Installation Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm, yarn, or pnpm package manager
- Git

### Step-by-Step Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/faculty-repository.git
   cd faculty-repository
   ```

2. **Install Dependencies**
   
   Using npm:
   ```bash
   npm install
   ```
   
   Using yarn:
   ```bash
   yarn install
   ```
   
   Using pnpm:
   ```bash
   pnpm install
   ```

3. **Configure Supabase**
   
   - Create a new project on [Supabase](https://supabase.com)
   - Copy your project URL and anon key
   - Create a `.env.local` file in the root directory:
   
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Access the Application**
   
   Open your browser and navigate to `http://localhost:8080`

## 📋 Usage Guide

### For Faculty Members

1. **Login/Registration**: Create an account or login with your institutional credentials
2. **Dashboard Access**: Navigate through your personalized dashboard
3. **Manage Publications**: Upload and organize your research papers, publications, and patents
4. **Track Activities**: Record workshops, FDPs, and awards received
5. **Upload Timetables**: Manage your class schedules and academic timetables
6. **Supervise Projects**: Track and manage student projects under your supervision
7. **Update Profile**: Keep your academic profile and information current

### For HODs (Heads of Departments)

1. **Department Overview**: Access comprehensive views of all faculty activities
2. **Generate Reports**: Create detailed reports on faculty performance and achievements
3. **Track Department Metrics**: Monitor overall department research output and activities
4. **Faculty Management**: Oversee faculty profiles and their academic contributions
5. **Analytics**: Use built-in analytics to gain insights into department performance

## 📁 Folder Structure

```
faculty-repository/
├── public/                    # Static assets
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── forms/           # Form components
│   │   └── layout/          # Layout components
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.ts       # Authentication logic
│   │   ├── useSupabase.ts   # Supabase integration
│   │   └── useQueries.ts    # React Query hooks
│   ├── integrations/        # External service integrations
│   │   └── supabase/        # Supabase configuration and client
│   ├── lib/                 # Utility functions and helpers
│   │   ├── utils.ts         # Common utilities
│   │   └── validations.ts   # Form validation schemas
│   ├── pages/               # Route components/pages
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── Login.tsx        # Authentication page
│   │   ├── Profile.tsx      # User profile management
│   │   └── Reports.tsx      # Reports and analytics
│   ├── styles/              # Global styles and Tailwind config
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies and scripts
```

## 🤝 Contributing Guidelines

We welcome contributions from the community! Here's how you can contribute:

### Getting Started

1. **Fork the Repository**
   ```bash
   # Click the "Fork" button on GitHub, then clone your fork
   git clone https://github.com/yourusername/faculty-repository.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Follow the existing code style and conventions
   - Write clear, concise commit messages
   - Add tests for new features when applicable
   - Update documentation as needed

4. **Test Your Changes**
   ```bash
   npm run test
   npm run build
   ```

5. **Submit a Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```
   
   Then open a pull request on GitHub with:
   - Clear description of changes
   - Screenshots for UI changes
   - Reference to any related issues

### Code Style Guidelines

- Follow existing TypeScript and React conventions
- Use meaningful variable and function names
- Keep components small and focused
- Write self-documenting code with appropriate comments
- Ensure responsive design for all UI components

### Reporting Issues

- Use GitHub Issues to report bugs or request features
- Provide detailed descriptions and steps to reproduce
- Include screenshots for UI-related issues
- Label issues appropriately

## 📄 License

This project is currently proprietary. No license has been specified at this time. Please contact the project maintainers for information about usage rights and permissions.

## 👥 Author & Credits

**Project developed by:**
- **Guru Prasaath and his Team**

### Acknowledgments

- Thanks to all contributors who have helped improve this project
- Special recognition to the academic community for providing valuable feedback
- Built with love for educational institutions worldwide

## 🌐 Live Demo

Experience the Faculty Repository platform live at: **[https://dsbs.netlify.app](https://dsbs.netlify.app)**

## 📞 Support & Contact

For questions, suggestions, or support:

- Create an issue on GitHub
- Contact the development team through the repository
- Check the documentation for common questions

---

**Made with ❤️ for the Academic Community**

*Last updated: June 2025*
