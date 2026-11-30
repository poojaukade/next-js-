
export default function Loading() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold">
        ROUTE LOADING — loading.tsx
      </h1>

      <p className="mt-4 text-yellow-400 text-xl">
        Entire dashboard is loading...
      </p>

      <div className="mt-8 h-64 border-4 border-yellow-400 rounded-xl flex items-center justify-center">
        <p className="text-2xl animate-pulse">
          WAITING FOR DASHBOARD
        </p>
      </div>
    </main>
  );
}
