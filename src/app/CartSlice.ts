import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product, CartItem } from '../Types';

function load(): CartItem[] {
  try {
    const s = localStorage.getItem('cart');
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}

function save(list: CartItem[]) {
  try { localStorage.setItem('cart', JSON.stringify(list)); } catch {}
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: { list: load() as CartItem[] },
  reducers: {
    add: (state, action: PayloadAction<Product>) => {
      const has = state.list.find(x => x.id === action.payload.id);
      if (!has) state.list.push({ ...action.payload, quantity: 1 });
      save(state.list);
    },
    del: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter(x => x.id !== action.payload);
      save(state.list);
    },
    change: (state, action: PayloadAction<{ id: number; num: number }>) => {
      const it = state.list.find(x => x.id === action.payload.id);
      if (it) {
        it.quantity += action.payload.num;
        if (it.quantity < 1) it.quantity = 1;
      }
      save(state.list);
    },
    clear: (state) => {
      state.list = [];
      save(state.list);
    }
  }
});

export const { add, del, change, clear } = cartSlice.actions;
export default cartSlice.reducer;