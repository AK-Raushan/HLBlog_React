import { useState } from "react";
import { usePosts } from "../hooks";
import { PostCard } from "./PostCard";
import Dropdown from "../../../components/ui/Dropdown";

const categories = [
  { label: "All categories", value: "all" },
  { label: "Programming", value: "programming" },
  { label: "React", value: "react" },
  { label: "DotNet", value: "dotnet" },
];

const authors = [
  { label: "All authors", value: "all" },
  { label: "John Doe", value: "john-doe" },
  { label: "Jane Smith", value: "jane-smith" },
  { label: "Bob Johnson", value: "bob-johnson" },
];

const PostList = () => {
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data:response, isLoading } = usePosts(page, pageSize);

  if (isLoading) return <p className="text-center mt-10">Loading posts...</p>;

  const posts = response?.data?.items || [];
  const total = response?.data?.total || 0;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Posts</h1>
      <p className="text-sm text-gray-500 mb-6">Total: {total}</p>

<div className="flex gap-4 mb-6 w-full justify-between">
      <Dropdown
        options={categories}
        placeholder="All categories"
        onChange={(val) => console.log(val)}
      />
      <Dropdown
        options={authors}
        placeholder="All authors"
        onChange={(val) => console.log(val)}
      />
    </div>
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Empty State */}
      {posts.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          No posts available
        </p>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-4">
        <button
          className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </button>

        <span className="px-4 py-2">Page {page}</span>

        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          disabled={posts.length < pageSize}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default PostList;