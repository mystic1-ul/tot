import Image from "next/image";
import Link from "next/link";
import { Products } from "./components/Products";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      {/* Admin Login Button */}
      <nav className="flex justify-end items-center p-6 bg-white dark:bg-zinc-900">
        <Link
          href="/admin/login"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Admin Login
        </Link>
      </nav>

      <main className="flex min-h-screen w-full flex-col items-center justify-start bg-white dark:bg-black px-16 py-8">
        <div className="w-full max-w-4xl">
          <h1 className="text-4xl font-bold mb-2 text-black dark:text-white">
            Welcome to Our Store
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
            Browse our amazing products below
          </p>
          <Products />
        </div>
      </main>
    </div>
  );
}
