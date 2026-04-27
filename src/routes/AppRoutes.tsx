import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import ProtectedRoute from '../components/ProtectedRoute';
import DashboardLayout from '../components/DashboardLayout';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotAuthorized from '../pages/NotAuthorized';
import NotFound from '../pages/NotFound';

// Lazy-loaded pages & modules
const Dashboard = lazy(() => import('../pages/Dashboard'));
const BlogList = lazy(() => import('../modules/blog/BlogList'));
const ColleagueFeed = lazy(() => import('../modules/feed/ColleagueFeed'));
const PersonalDocuments = lazy(() => import('../modules/documents/PersonalDocuments'));
const PaycheckViewer = lazy(() => import('../modules/paycheck/PaycheckViewer'));
const HRPortal = lazy(() => import('../modules/hr/HRPortal'));
const UserProfile = lazy(() => import('../modules/profile/UserProfile'));
const Timesheet = lazy(() => import('../modules/timesheet/Timesheet'));
const EmployeeReports = lazy(() => import('../modules/reports/EmployeeReports'));
const ExecutiveReports = lazy(() => import('../modules/reports/ExecutiveReports'));
const ExecutiveDashboard = lazy(() => import('../modules/executives/ExecutiveDashboard'));
const UserManagement = lazy(() => import('../modules/admin/UserManagement'));

const PageLoader = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
    <CircularProgress />
  </Box>
);

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/not-authorized" element={<NotAuthorized />} />

      {/* Protected — all authenticated users */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<PageLoader />}>
              <Dashboard />
            </Suspense>
          }
        />

        <Route
          path="/profile"
          element={
            <Suspense fallback={<PageLoader />}>
              <UserProfile />
            </Suspense>
          }
        />

        <Route
          path="/blog"
          element={
            <Suspense fallback={<PageLoader />}>
              <BlogList />
            </Suspense>
          }
        />

        {/* Employees, Managers, Admin, HR, Executives */}
        <Route
          path="/feed"
          element={
            <ProtectedRoute allowedRoles={['EXECUTIVE', 'ADMIN', 'HR', 'EMPLOYEE', 'MANAGER']}>
              <Suspense fallback={<PageLoader />}>
                <ColleagueFeed />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/documents"
          element={
            <ProtectedRoute allowedRoles={['EXECUTIVE', 'ADMIN', 'HR', 'EMPLOYEE', 'MANAGER']}>
              <Suspense fallback={<PageLoader />}>
                <PersonalDocuments />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/paycheck"
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'HR', 'EMPLOYEE', 'MANAGER']}>
              <Suspense fallback={<PageLoader />}>
                <PaycheckViewer />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/hr"
          element={
            <ProtectedRoute allowedRoles={['EXECUTIVE', 'ADMIN', 'HR', 'MANAGER']}>
              <Suspense fallback={<PageLoader />}>
                <HRPortal />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/timesheet"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'ADMIN', 'HR']}>
              <Suspense fallback={<PageLoader />}>
                <Timesheet />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'HR', 'MANAGER']}>
              <Suspense fallback={<PageLoader />}>
                <EmployeeReports />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/executive-reports"
          element={
            <ProtectedRoute allowedRoles={['EXECUTIVE', 'ADMIN']}>
              <Suspense fallback={<PageLoader />}>
                <ExecutiveReports />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/executives"
          element={
            <ProtectedRoute allowedRoles={['EXECUTIVE']}>
              <Suspense fallback={<PageLoader />}>
                <ExecutiveDashboard />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'HR', 'EXECUTIVE']}>
              <Suspense fallback={<PageLoader />}>
                <UserManagement />
              </Suspense>
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
