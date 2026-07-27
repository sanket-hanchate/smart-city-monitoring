import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';
import toast from 'react-hot-toast';

const storedUser = localStorage.getItem('smart_city_user')
  ? JSON.parse(localStorage.getItem('smart_city_user'))
  : null;
const storedToken = localStorage.getItem('smart_city_token') || null;

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await API.post('/auth/login', credentials);
    localStorage.setItem('smart_city_token', response.data.token);
    localStorage.setItem('smart_city_user', JSON.stringify(response.data.user));
    toast.success(`Welcome back, ${response.data.user.name}!`);
    return response.data;
  } catch (error) {
    const msg = error.response?.data?.message || 'Login failed';
    toast.error(msg);
    return rejectWithValue(msg);
  }
});

export const signupUser = createAsyncThunk('auth/signup', async (userData, { rejectWithValue }) => {
  try {
    const response = await API.post('/auth/signup', userData);
    localStorage.setItem('smart_city_token', response.data.token);
    localStorage.setItem('smart_city_user', JSON.stringify(response.data.user));
    toast.success('Account created successfully!');
    return response.data;
  } catch (error) {
    const msg = error.response?.data?.message || 'Signup failed';
    toast.error(msg);
    return rejectWithValue(msg);
  }
});

export const getProfile = createAsyncThunk('auth/getProfile', async (_, { rejectWithValue }) => {
  try {
    const response = await API.get('/auth/me');
    return response.data.user;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch user');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedUser,
    token: storedToken,
    isAuthenticated: !!storedToken,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      localStorage.removeItem('smart_city_token');
      localStorage.removeItem('smart_city_user');
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      toast.success('Logged out successfully');
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Signup
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Profile
      .addCase(getProfile.fulfilled, (state, action) => {
        state.user = action.payload;
        localStorage.setItem('smart_city_user', JSON.stringify(action.payload));
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
