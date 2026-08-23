import { useQuery } from "@tanstack/react-query";
import { getPosts } from "./api";

type Post = {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  authorId: number;
  authorName: string;
  status: string;
  viewCount: number;
  createdAt: string;
  categories: string[];
  tags: string[];
};

type PostResponse = {
  isSuccess: boolean;
  data: {
    total: number;
    items: Post[];
  };
};

export const usePosts = (page: number, pageSize: number) => {
  return useQuery<PostResponse>({
    queryKey: ["posts", page, pageSize],
    queryFn: () => getPosts(page, pageSize),
    placeholderData: (prev) => prev
  });
};