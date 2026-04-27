import React, { createContext, useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginStart, loginSuccess, loginFailure, logout as logoutAction } from '../store/slices/authSlice';
import { loginUser } from '../api/auth.api';
import {
  decodeToken,
  getTokenFromStorage,
  setTokenInStorage,
  removeTokenFromStorage,
  isTokenExpired,
} from '../utils/jwtUtils';
import type { Role } from '../utils/roleConfig';

// ── DEV-ONLY mock users (bypasses backend) ─────────────────────────────────────
const _createMockToken = (payload: object): string => {
  const enc = (obj: object) =>
    btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  return `${enc({ alg: 'HS256', typ: 'JWT' })}.${enc(payload)}.mock_dev_sig`;
};

const DEV_MOCK_USERS: Record<string, { password: string; firstName: string; lastName: string; email: string; role: string; subRole: string; department: string }> = {
  admin: {
    password: 'Admin@123',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@workforce.com',
    role: 'ADMIN',
    subRole: 'ADMIN',
    department: 'IT',
  },
  hrmanager: {
    password: 'Hr@12345',
    firstName: 'HR',
    lastName: 'Manager',
    email: 'hr@workforce.com',
    role: 'HR',
    subRole: 'HR',
    department: 'Human Resources',
  },
  employee: {
    password: 'Emp@12345',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@workforce.com',
    role: 'EMPLOYEE',
    subRole: 'INTERNAL_EMPLOYEE',
    department: 'Engineering',
  },
};
// ──────────────────────────────────────────────────────────────────────────────

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (role: Role | Role[]) => boolean;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  logout: () => {},
  hasRole: () => false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const token = getTokenFromStorage();
    if (token && !isTokenExpired(token)) {
      const decoded = decodeToken(token);
      if (decoded) {
        dispatch(
          loginSuccess({
            token,
            user: {
              username: decoded.sub,
              email: decoded.email,
              firstName: decoded.firstName,
              lastName: decoded.lastName,
              role: decoded.role,
              subRole: decoded.subRole,
              profilePicture: decoded.profilePicture,
              phone: decoded.phone,
              department: decoded.department,
            },
          })
        );
      }
    }
    setIsLoading(false);
  }, [dispatch]);

  const login = useCallback(
    async (username: string, password: string) => {
      // ── DEV mock bypass (no real backend needed) ──────────────────────────────
      const mock = DEV_MOCK_USERS[username.toLowerCase()];
      if (mock && mock.password === password) {
        const payload = {
          sub: username.toLowerCase(),
          role: mock.role,
          subRole: mock.subRole,
          firstName: mock.firstName,
          lastName: mock.lastName,
          email: mock.email,
          department: mock.department,
          exp: 9999999999,
          iat: Math.floor(Date.now() / 1000),
        };
        const token = _createMockToken(payload);
        setTokenInStorage(token);
        dispatch(
          loginSuccess({
            token,
            user: {
              username: payload.sub,
              email: payload.email,
              firstName: payload.firstName,
              lastName: payload.lastName,
              role: payload.role as Role,
              subRole: payload.subRole as any,
              department: payload.department,
            },
          })
        );
        enqueueSnackbar(`Welcome back, ${mock.firstName}!`, { variant: 'success' });
        navigate('/dashboard', { replace: true });
        return;
      }
      // ─────────────────────────────────────────────────────────────────────────
      dispatch(loginStart());
      try {
        const { token } = await loginUser({ username, password });
        const decoded = decodeToken(token);
        if (!decoded) throw new Error('Invalid token received');
        setTokenInStorage(token);
        dispatch(
          loginSuccess({
            token,
            user: {
              username: decoded.sub,
              email: decoded.email,
              firstName: decoded.firstName,
              lastName: decoded.lastName,
              role: decoded.role,
              subRole: decoded.subRole,
              profilePicture: decoded.profilePicture,
              phone: decoded.phone,
              department: decoded.department,
            },
          })
        );
        enqueueSnackbar(`Welcome back, ${decoded.firstName}!`, { variant: 'success' });
        navigate('/dashboard', { replace: true });
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Invalid credentials. Please try again.';
        dispatch(loginFailure(msg));
        enqueueSnackbar(msg, { variant: 'error' });
      }
    },
    [dispatch, navigate, enqueueSnackbar]
  );

  const logout = useCallback(() => {
    removeTokenFromStorage();
    dispatch(logoutAction());
    navigate('/login', { replace: true });
    enqueueSnackbar('You have been logged out.', { variant: 'info' });
  }, [dispatch, navigate, enqueueSnackbar]);

  const hasRole = useCallback(
    (role: Role | Role[]) => {
      if (!user) return false;
      return Array.isArray(role) ? role.includes(user.role) : user.role === role;
    },
    [user]
  );

  const value = useMemo(
    () => ({ isAuthenticated, isLoading, login, logout, hasRole }),
    [isAuthenticated, isLoading, login, logout, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
