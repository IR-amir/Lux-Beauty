import { configureStore } from '@reduxjs/toolkit';
import cart from './cartSlice';
import user from './userSlice';
import fav from './favSlice';

export const store = configureStore({
  reducer: { cart, user, fav }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;