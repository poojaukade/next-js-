


import { Suspense } from "react";
import WeatherSection from "./components/WeatherSection";
import NewsSection from "./components/NewsSection";
import ArticlesSection from "./components/ArticlesSection";
import Skeleton from "./components/Skeleton";
import CachedArticles from "./components/CachedArticles";

export default function DashboardPage() {
  //  new Promise((resolve) => setTimeout(resolve, 8000));
  return (
    <main className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold">
          News & Weather Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Your daily information overview
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold mb-4">Weather</h2>

        <Suspense fallback={<Skeleton rows={3} />}>
          <WeatherSection />
        </Suspense>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Latest Stories</h2>

        <Suspense fallback={<Skeleton rows={4} />}>
          <NewsSection />
        </Suspense>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Latest Articles</h2>

        <Suspense fallback={<Skeleton rows={5} />}>
          <ArticlesSection />
        </Suspense>
      </section>

      <section>
  <Suspense fallback={<Skeleton rows={4} />}>
    <CachedArticles />
  </Suspense>
</section>
    </main>
  );
}
