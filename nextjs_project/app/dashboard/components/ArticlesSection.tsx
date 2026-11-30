



import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type PostsResponse = {
  posts: Post[];
};

export default async function ArticlesSection() {
  const response = await fetch("https://dummyjson.com/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch articles");
  }

  const data: PostsResponse = await response.json();

  const posts = data.posts.slice(0, 5);

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <article
          key={post.id}
          className="border rounded-lg p-4 space-y-2"
        >
          <h3 className="font-semibold">{post.title}</h3>

          <p className="text-sm text-gray-600">
            {post.body.slice(0, 120)}...
          </p>

          <Link
            href={`/dashboard/articles/${post.id}`}
            className="text-blue-600 hover:underline text-sm"
          >
            Read more
          </Link>
        </article>
      ))}
    </div>
  );
}
