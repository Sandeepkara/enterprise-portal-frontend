import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchFeedPosts } from '../../api/feed.api';

export interface FeedPost {
  id: number;
  author: string;
  authorAvatar?: string;
  department: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  liked: boolean;
  postedAt: string;
}

interface FeedState {
  posts: FeedPost[];
  loading: boolean;
  error: string | null;
}

const initialState: FeedState = {
  posts: [],
  loading: false,
  error: null,
};

export const getFeedPosts = createAsyncThunk(
  'feed/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchFeedPosts();
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load feed');
    }
  }
);

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    toggleFeedLike(state, action) {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFeedPosts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getFeedPosts.fulfilled, (state, action) => { state.loading = false; state.posts = action.payload; })
      .addCase(getFeedPosts.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });
  },
});

export const { toggleFeedLike } = feedSlice.actions;
export default feedSlice.reducer;
