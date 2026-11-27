import WeatherSection from "./components/WeatherSection";
import NewsSection from "./components/NewsSection";
import ArticlesSection from "./components/ArticlesSection";
import { Suspense } from "react";


export default function DashboardPage() {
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
                <h2 className="text-xl font-semibold mb-4">
                    Weather
                </h2>

                <Suspense fallback={<p>Loading Pune weather...</p>}>
                    <WeatherSection />
                </Suspense>
            </section>

            <section>
                <h2 className="text-xl font-semibold mb-4">
                    Latest Stories
                </h2>

                <Suspense fallback={<p>Loading latest stories...</p>}>
                    <NewsSection />
                </Suspense>
            </section>

            <section>
                <h2 className="text-xl font-semibold mb-4">
                    Latest Stories
                </h2>
                <div className="border rounded-lg p-6">
                    News section will appear here.
                </div>
            </section>

           <section>
  <h2 className="text-xl font-semibold mb-4">Latest Articles</h2>

  <Suspense fallback={<p>Loading latest articles...</p>}>
    <ArticlesSection />
  </Suspense>
</section>
        </main>
    );
}
