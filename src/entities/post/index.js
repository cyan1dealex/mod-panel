export { PostCard } from './ui/PostCard';
export { mockPosts } from './model/mockPosts';

export {
  moderationReducer,
  approvePost,
  rejectPost,
  resetPostStatus,
} from './model/moderationSlice';

export { useGetPostsQuery, useGetPostByIdQuery } from './api/postsApi';
