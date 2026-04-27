import { jwtDecode } from 'jwt-decode';
import type { Role, SubRole } from './roleConfig';

export interface DecodedToken {
  sub: string;           // username / email
  role: Role;
  subRole: SubRole;
  firstName: string;
  lastName: string;
  email: string;
  profilePicture?: string;
  phone?: string;
  department?: string;
  exp: number;
  iat: number;
}

export const decodeToken = (token: string): DecodedToken | null => {
  try {
    return jwtDecode<DecodedToken>(token);
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeToken(token);
  if (!decoded) return true;
  return Date.now() >= decoded.exp * 1000;
};

export const getTokenFromStorage = (): string | null =>
  localStorage.getItem('jwt_token');

export const setTokenInStorage = (token: string): void =>
  localStorage.setItem('jwt_token', token);

export const removeTokenFromStorage = (): void =>
  localStorage.removeItem('jwt_token');
