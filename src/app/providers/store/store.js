import { configureStore } from '@reduxjs/toolkit';
import { moderationReducer } from '@/entities/post';
import { baseApi } from '@/shared/api/baseApi';

const STORAGE_KEY = 'mod_panel_moderation';

const loadModerationState = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;
    return { moderation: JSON.parse(serialized) };
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    moderation: moderationReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },

  preloadedState: loadModerationState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.moderation));
  } catch (error) {
    console.log(error);
  }
});
