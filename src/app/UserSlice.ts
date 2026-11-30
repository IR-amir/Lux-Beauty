import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types';

function load(): User | null {
  try {
    const s = localStorage.getItem('User');
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

const userSlice = createSlice({
  name: 'user',
  initialState: { user: load() as User | null },
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      try { localStorage.setItem('User', JSON.stringify(action.payload)); } catch {}
    },
    logout: (state) => {
      state.user = null;
      try { localStorage.removeItem('User'); } catch {}
    }
  }
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;