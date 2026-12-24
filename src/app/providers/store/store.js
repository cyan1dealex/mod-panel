import { configureStore } from '@reduxjs/toolkit';
import { moderationReducer } from '@/entities/post';

export const store = configureStore({
  reducer: {
    moderation: moderationReducer,
  },
});