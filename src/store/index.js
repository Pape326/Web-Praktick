import { configureStore } from '@reduxjs/toolkit';
import form from './formSlice';
import modal from './modalSlice';

export const store = configureStore({
  reducer: { form, modal },
});

export default store;
