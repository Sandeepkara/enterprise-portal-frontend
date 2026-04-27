import axiosInstance from './axiosInstance';
import type { BlogPost } from '../store/slices/blogSlice';

export interface PagedResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

export const fetchBlogPosts = async (page = 0, size = 10): Promise<PagedResponse<BlogPost>> => {
  const response = await axiosInstance.get<PagedResponse<BlogPost>>('/blog/posts', {
    params: { page, size },
  });
  return response.data;
};

export const fetchBlogPostById = async (id: number): Promise<BlogPost> => {
  const response = await axiosInstance.get<BlogPost>(`/blog/posts/${id}`);
  return response.data;
};

export const createBlogPost = async (
  data: Omit<BlogPost, 'id' | 'publishedAt' | 'likes' | 'comments' | 'liked'>
): Promise<BlogPost> => {
  const response = await axiosInstance.post<BlogPost>('/blog/posts', data);
  return response.data;
};

export const likeBlogPost = async (id: number): Promise<void> => {
  await axiosInstance.post(`/blog/posts/${id}/like`);
};

export const deleteBlogPost = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/blog/posts/${id}`);
};
