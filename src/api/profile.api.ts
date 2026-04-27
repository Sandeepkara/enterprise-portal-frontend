import axiosInstance from './axiosInstance';
import type { AuthUser } from '../store/slices/authSlice';

export const getUserProfile = async (): Promise<AuthUser> => {
  const response = await axiosInstance.get<AuthUser>('/profile');
  return response.data;
};

export const updateUserProfile = async (data: Partial<AuthUser>): Promise<AuthUser> => {
  const response = await axiosInstance.put<AuthUser>('/profile', data);
  return response.data;
};

export const uploadProfilePicture = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosInstance.post<{ url: string }>('/profile/picture', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
