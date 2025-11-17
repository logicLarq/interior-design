import { motion } from 'framer-motion';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-zinc-900 mb-4">404</h1>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
          Page Not Found
        </h2>

        <p className="text-lg text-zinc-700 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-zinc-900 text-white rounded-lg font-semibold hover:bg-zinc-800 transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 border border-zinc-900 text-zinc-900 rounded-lg font-semibold hover:bg-zinc-900 hover:text-white transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}