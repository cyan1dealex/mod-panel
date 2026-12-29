import { baseApi } from '@/shared/api/baseApi';

export const postsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: ({ limit = 20, skip = 0 } = {}) => `/posts?limit=${limit}&skip=${skip}`,
      providesTags: ['Posts'],
    }),
    getPostById: builder.query({
      query: (id) => `/posts/${id}`,
    }),
  }),
});

export const { useGetPostsQuery, useGetPostByIdQuery } = postsApi;