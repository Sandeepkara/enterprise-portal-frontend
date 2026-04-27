import axiosInstance from './axiosInstance';
import type { AuthUser } from '../store/slices/authSlice';

export interface AdminUser extends AuthUser {
  id: number;
  status: 'PENDING' | 'ACTIVE' | 'REJECTED';
  position?: string;
  isActive?: boolean;
}

export const getAllUsers = async (): Promise<AdminUser[]> => {
  const response = await axiosInstance.get<AdminUser[]>('/users');
  return response.data;
};

export const getPendingUsers = async (): Promise<AdminUser[]> => {
  const response = await axiosInstance.get<AdminUser[]>('/users/pending');
  return response.data;
};

export const approveUser = async (id: number, role: string): Promise<AdminUser> => {
  const response = await axiosInstance.put<AdminUser>(`/users/${id}/approve`, { role });
  return response.data;
};

export const rejectUser = async (id: number): Promise<AdminUser> => {
  const response = await axiosInstance.put<AdminUser>(`/users/${id}/reject`);
  return response.data;
};

export const assignRole = async (id: number, role: string): Promise<AdminUser> => {
  const response = await axiosInstance.put<AdminUser>(`/users/${id}/role`, { role });
  return response.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/users/${id}`);
};
