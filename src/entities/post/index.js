export { PostCard } from './ui/PostCard/PostCard';
export { PostCardSkeleton } from './ui/PostCardSkeleton/PostCardSkeleton';

export {
  moderationReducer,
  approvePost,
  rejectPost,
  resetPostStatus,
} from './model/moderationSlice';

export { useGetPostsQuery, useGetPostByIdQuery } from './api/postsApi';
