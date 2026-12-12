import {createAsyncThunk} from '@reduxjs/toolkit';

import * as authApi from '@/features/auth/api/auth.api';
import type {LoginCredentials} from '@/features/auth/types';

export const login = createAsyncThunk<string, LoginCredentials, {rejectValue: string}>(
  'auth/login',
  async (credentials, {rejectWithValue}) => {
    try {
      const token = await authApi.login(credentials);
      return token.accessToken;
    } catch (err) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue('Login failed');
    }
  }
);

export const restoreSession = createAsyncThunk<string, void, {rejectValue: string}>(
  'auth/restoreSession',
  async (_, {rejectWithValue}) => {
    try {
      const token = await authApi.refresh();
      return token.accessToken;
    } catch (err) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue('Session expired');
    }
  }
);

export const logout = createAsyncThunk<void, void, {rejectValue: string}>(
  'auth/logout',
  async () => {
    await authApi.logout();
  }
);
