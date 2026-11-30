
import { cacheLife } from "next/cache";

type Post = {
  id: number;
  title: string;
};

type PostsResponse = {
  posts: Post[];
};

async function getCachedArticles() {
  "use cache";

  cacheLife({
    stale: 60,
    revalidate: 60,
    expire: 300,
  });

  const response = await fetch(
    "https://dummyjson.com/posts"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch cached articles");
  }

  const data: PostsResponse = await response.json();

  return {
    posts: data.posts.slice(0, 5),
    generatedAt: new Date().toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
    }),
  };
}

export default async function CachedArticles() {
  const { posts, generatedAt } = await getCachedArticles();

  return (
    <section className="border-2 border-green-500 rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-bold">
        Cached Articles
      </h2>

      <p className="text-sm text-green-700">
        Last generated: {generatedAt}
      </p>

      {posts.map((post) => (
        <article key={post.id} className="border rounded-lg p-3">
          {post.title}
        </article>
      ))}
    </section>
  );
}
