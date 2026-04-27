import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchBlogPosts, createBlogPost as createPost } from '../../api/blog.api';

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  summary: string;
  author: string;
  authorAvatar?: string;
  category: string;
  tags: string[];
  imageUrl?: string;
  publishedAt: string;
  likes: number;
  comments: number;
  liked: boolean;
}

interface BlogState {
  posts: BlogPost[];
  loading: boolean;
  error: string | null;
  selectedPost: BlogPost | null;
  page: number;
  totalPages: number;
}

const initialState: BlogState = {
  posts: [],
  loading: false,
  error: null,
  selectedPost: null,
  page: 0,
  totalPages: 0,
};

export const getBlogPosts = createAsyncThunk(
  'blog/fetchPosts',
  async (page: number, { rejectWithValue }) => {
    try {
      return await fetchBlogPosts(page);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load posts');
    }
  }
);

export const addBlogPost = createAsyncThunk(
  'blog/createPost',
  async (data: Omit<BlogPost, 'id' | 'publishedAt' | 'likes' | 'comments' | 'liked'>, { rejectWithValue }) => {
    try {
      return await createPost(data);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create post');
    }
  }
);

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setSelectedPost(state, action: PayloadAction<BlogPost | null>) {
      state.selectedPost = action.payload;
    },
    togglePostLike(state, action: PayloadAction<number>) {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBlogPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBlogPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.content;
        state.totalPages = action.payload.totalPages;
        state.page = action.payload.number;
      })
      .addCase(getBlogPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addBlogPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      });
  },
});

export const { setSelectedPost, togglePostLike } = blogSlice.actions;
export default blogSlice.reducer;
