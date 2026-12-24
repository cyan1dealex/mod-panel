import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  statuses: {},
  reasons: {},
};

export const moderationSlice = createSlice({
  name: 'moderation',
  initialState,
  reducers: {
    approvePost: (state, action) => {
      const postId = action.payload;
      state.statuses[postId] = 'approved';
      delete state.reasons[postId];
    },
    rejectPost: (state, action) => {
      const { id, reason = 'The reason is not specified.' } = action.payload;
      state.statuses[id] = 'rejected';
      state.reasons[id] = reason;
    },
    resetPostStatus: (state, action) => {
      const postId = action.payload;
      delete state.statuses[postId];
      delete state.reasons[postId];
    },
  },
});

export const { approvePost, rejectPost, resetPostStatus } = moderationSlice.actions;
export const moderationReducer = moderationSlice.reducer;