
type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type ArticlePageProps = {
  params: Promise<{
    id: string;
  }>;
};



// export async function generateStaticParams() {
//   const response = await fetch("https://dummyjson.com/posts");

//   if (!response.ok) {
//     throw new Error("Failed to fetch articles for static params");
//   }

//   const data: { posts: { id: number }[] } = await response.json();

//   return data.posts.slice(0, 5).map((post) => ({
//     id: String(post.id),
//   }));
// }


export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  // Step 1: Read the dynamic route ID
  const { id } = await params;

  // Step 2: Fetch the selected article
  const response = await fetch(
    `https://dummyjson.com/posts/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch article");
  }

  // Step 3: Convert the response into article data
  const post: Post = await response.json();

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-4">
      <h1 className="text-3xl font-bold">{post.title}</h1>

      <p className="text-gray-500 text-sm">
        Article ID: {post.id} | Author ID: {post.userId}
      </p>

      <p className="text-gray-700 leading-7">{post.body}</p>
    </main>
  );
}
