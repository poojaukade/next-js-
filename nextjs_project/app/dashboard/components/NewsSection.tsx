




type Story = {
  id: number;
  title: string;
  by: string;
  score: number;
  url?: string;
};

export default async function NewsSection() {
  // Randomly fail 50% of the time
//   const shouldFail = Math.random() < 0.5;
//  console.log("NewsSection retry check:", shouldFail);
//   if (shouldFail) {
//     throw new Error("Random NewsSection failure!");
//   }
  // Step 1: Get the story IDs
  const idsResponse = await fetch(
    "https://hacker-news.firebaseio.com/v0/topstories.json"
  );

  if (!idsResponse.ok) {
    throw new Error("Failed to fetch story IDs");
  }

  const storyIds: number[] = await idsResponse.json();

  // Step 2: Select the first 5 IDs
  const selectedIds = storyIds.slice(0, 5);

  // Step 3: Fetch all 5 stories in parallel
  const stories = await Promise.all(
    selectedIds.map(async (id) => {
      const response = await fetch(
        `https://hacker-news.firebaseio.com/v0/item/${id}.json`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch story ${id}`);
      }

      return (await response.json()) as Story;
    })
  );

  return (
    <div className="space-y-4">
      {stories.map((story) => (
        <article
          key={story.id}
          className="border rounded-lg p-4"
        >
          <h3 className="font-semibold">
            {story.title}
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            By {story.by} · {story.score} points
          </p>

          {story.url && (
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Read story
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
