export interface User {
  id: string;
  name: string;
  username: string;
  password: string;
  email?: string;
  createdAt: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt?: string;
  comments: Comment[];
  likes: number;
  shares: number;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  username: string;
  body: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
  users: User[];
  loading: boolean;
  error: string | null;
}

export interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  filter: 'all' | 'newest' | 'popular';
  searchTerm: string;
}