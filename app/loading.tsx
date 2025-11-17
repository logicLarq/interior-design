export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-zinc-900 border-t-transparent"></div>
        <p className="mt-4 text-zinc-700 font-semibold">Loading...</p>
      </div>
    </div>
  );
}