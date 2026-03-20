import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Post, PostsState, Comment } from '../../types';

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  filter: 'all',
  searchTerm: '',
};

export const fetchPostsFromAPI = createAsyncThunk('posts/fetchPosts', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
  return response.data.slice(0, 15);
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    createPost: (state, action: PayloadAction<{ userId: string; username: string; title: string; body: string }>) => {
      const newPost: Post = {
        id: `post_${Date.now()}`,
        ...action.payload,
        createdAt: new Date().toISOString(),
        comments: [],
        likes: 0,
        shares: 0,
      };
      state.posts.unshift(newPost);
    },

    updatePost: (state, action: PayloadAction<{ id: string; title: string; body: string }>) => {
      const post = state.posts.find((p) => p.id === action.payload.id);
      if (post) {
        post.title = action.payload.title;
        post.body = action.payload.body;
        post.updatedAt = new Date().toISOString();
      }
    },

    deletePost: (state, action: PayloadAction<string>) => {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },

    addComment: (state, action: PayloadAction<{ postId: string; userId: string; username: string; body: string }>) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        const newComment: Comment = {
          id: `comment_${Date.now()}`,
          ...action.payload,
          createdAt: new Date().toISOString(),
        };
        post.comments.push(newComment);
      }
    },

    updateComment: (state, action: PayloadAction<{ postId: string; commentId: string; body: string }>) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        const comment = post.comments.find((c) => c.id === action.payload.commentId);
        if (comment) {
          comment.body = action.payload.body;
          comment.updatedAt = new Date().toISOString();
        }
      }
    },

    deleteComment: (state, action: PayloadAction<{ postId: string; commentId: string }>) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        post.comments = post.comments.filter((c) => c.id !== action.payload.commentId);
      }
    },

    likePost: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) post.likes += 1;
    },

    sharePost: (state, action: PayloadAction<{ postId: string; userId: string; username: string }>) => {
      const original = state.posts.find((p) => p.id === action.payload.postId);
      if (original) {
        const shared: Post = {
          ...original,
          id: `post_${Date.now()}`,
          userId: action.payload.userId,
          username: action.payload.username,
          createdAt: new Date().toISOString(),
          shares: 0,
          likes: 0,
          comments: [],
        };
        original.shares += 1;
        state.posts.unshift(shared);
      }
    },

    setFilter: (state, action: PayloadAction<'all' | 'newest' | 'popular'>) => {
      state.filter = action.payload;
    },

    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPostsFromAPI.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPostsFromAPI.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.map((post: any) => ({
          id: post.id.toString(),
          userId: post.userId.toString(),
          username: `User${post.userId}`,
          title: post.title,
          body: post.body,
          createdAt: new Date().toISOString(),
          comments: [],
          likes: Math.floor(Math.random() * 50),
          shares: Math.floor(Math.random() * 20),
        }));
      })
      .addCase(fetchPostsFromAPI.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch posts';
      });
  },
});

export const {
  createPost,
  updatePost,
  deletePost,
  addComment,
  updateComment,
  deleteComment,
  likePost,
  sharePost,
  setFilter,
  setSearchTerm,
} = postsSlice.actions;

export default postsSlice.reducer;