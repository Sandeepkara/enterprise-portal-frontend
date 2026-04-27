import axiosInstance from './axiosInstance';
import type { FeedPost } from '../store/slices/feedSlice';

export const fetchFeedPosts = async (): Promise<FeedPost[]> => {
  const response = await axiosInstance.get<FeedPost[]>('/feed/posts');
  return response.data;
};

export const likeFeedPost = async (id: number): Promise<void> => {
  await axiosInstance.post(`/feed/posts/${id}/like`);
};

export const createFeedPost = async (
  data: FormData
): Promise<FeedPost> => {
  const response = await axiosInstance.post<FeedPost>('/feed/posts', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
