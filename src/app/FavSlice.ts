import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

function load(): number[] {
  try {
    const s = localStorage.getItem('fav');
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}

function save(list: number[]) {
  try { localStorage.setItem('fav', JSON.stringify(list)); } catch {}
}

const favSlice = createSlice({
  name: 'fav',
  initialState: { list: load() as number[] },
  reducers: {
    toggle: (state, action: PayloadAction<number>) => {
      if (state.list.includes(action.payload)) {
        state.list = state.list.filter(id => id !== action.payload);
      } else {
        state.list.push(action.payload);
      }
      save(state.list);
    },
    del: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter(id => id !== action.payload);
      save(state.list);
    }
  }
});

export const { toggle, del } = favSlice.actions;
export default favSlice.reducer;