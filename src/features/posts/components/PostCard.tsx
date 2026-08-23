const PostCard = ({ post }: { post: any }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">
        {post.title}
      </h2>

      <p className="text-sm text-gray-500 mb-2">
        By {post.authorName}
      </p>

      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
        {post.excerpt || post.content}
      </p>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-2">
        {post.categories?.map((cat: string) => (
          <span
            key={cat}
            className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {post.tags?.map((tag: string) => (
          <span
            key={tag}
            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export { PostCard };