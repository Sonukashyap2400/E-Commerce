import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const backendurl = import.meta.env.VITE_BACKEND_URL;

export const fetchUserCart = createAsyncThunk(
  'auth/fetchUserCart',
  async (token, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${backendurl}/api/cart/get`, { headers: { token } });
      if (response.data.success) {
        return response.data.cartData;
      }
      return rejectWithValue(response.data.message);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  token: localStorage.getItem('token') || null,
  user: null,
  isAuthenticated: !!localStorage.getItem('token')
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = !!action.payload;
      if (action.payload) {
        localStorage.setItem('token', action.payload);
      } else {
        localStorage.removeItem('token');
      }
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
    },
    setUser: (state, action) => {
      state.user = action.payload;
    }
  }
});

export const { setToken, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
