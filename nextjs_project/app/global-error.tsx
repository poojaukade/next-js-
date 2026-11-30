
"use client";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
          <h1 className="text-3xl font-bold text-red-600">
            Something went wrong!
          </h1>

          <p className="text-gray-600 mt-3">
            An unexpected application error occurred.
          </p>

          {error.digest && (
            <p className="text-sm text-gray-400 mt-2">
              Error reference: {error.digest}
            </p>
          )}

          <button
            onClick={() => reset()}
            className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
