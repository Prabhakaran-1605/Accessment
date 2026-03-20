import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';
import type { AuthState, User } from '../../types';

const initialState: AuthState = {
  isAuthenticated: !!Cookies.get('socialfeed_user'),
  currentUser: null,
  users: [],
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerUser: (state, action: PayloadAction<Omit<User, 'id' | 'createdAt'>>) => {
      const existingUser = state.users.find(
        (u) => u.username.toLowerCase() === action.payload.username.toLowerCase()
      );

      if (existingUser) {
        state.error = 'Username already taken';
        return;
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        ...action.payload,
        createdAt: new Date().toISOString(),
      };

      state.users.push(newUser);
      state.error = null;
    },

    loginUser: (state, action: PayloadAction<{ username: string; password: string }>) => {
      const user = state.users.find(
        (u) =>
          u.username.toLowerCase() === action.payload.username.toLowerCase() &&
          u.password === action.payload.password
      );

      if (!user) {
        state.error = 'Invalid username or password';
        return;
      }

      state.isAuthenticated = true;
      state.currentUser = user;
      state.error = null;
      Cookies.set('socialfeed_user', JSON.stringify(user), { expires: 7 });
    },

    logoutUser: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
      Cookies.remove('socialfeed_user');
    },

    loadUserFromCookie: (state) => {
      const userCookie = Cookies.get('socialfeed_user');
      if (userCookie) {
        try {
          const user = JSON.parse(userCookie);
          state.currentUser = user;
          state.isAuthenticated = true;
          if (!state.users.find((u) => u.id === user.id)) {
            state.users.push(user);
          }
        } catch {
          Cookies.remove('socialfeed_user');
        }
      }
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser, loadUserFromCookie, clearAuthError } =
  authSlice.actions;
export default authSlice.reducer;