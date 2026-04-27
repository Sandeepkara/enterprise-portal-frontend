# Enterprise Collaboration & Workforce Portal — Frontend
React + TypeScript frontend for the Enterprise Workforce Portal.
## Tech Stack
- React 19 + TypeScript
- Vite (build tool)
- Material UI (MUI v7)
- Redux Toolkit (state management)
- React Router v7
- Axios (API calls)
- JWT Decode
## Features
- JWT-based login & role-aware routing
- Role dashboards: EXECUTIVE, MANAGER, EMPLOYEE, HR
- Timesheets (submit / approve / reject workflow)
- Payroll / Pay Stubs
- HR Employee Management
- Blog & Feed
- Document Upload/View
- Reports
## Getting Started
### Prerequisites
- Node.js 18+
- npm 9+
### 1. Install dependencies
\\\ash
npm install
\\\
### 2. Configure API URL
Create a \.env\ file in the project root:
\\\
VITE_API_BASE_URL=http://localhost:8080
\\\
### 3. Run the app
\\\ash
npm run dev
\\\
App runs at: \http://localhost:5173\
### 4. Build for production
\\\ash
npm run build
\\\
## Backend
See [enterprise-portal-backend](https://github.com/Sandeepkara/enterprise-portal-backend)
