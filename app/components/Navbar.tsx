"use client";

import Link from "next/link";

type NavbarProps = {
  user?: {
    name?: string | null;
  } | null;
};

export default function Navbar({ user }: NavbarProps) {
  return (
    <nav className="w-full border-b bg-white px-6 md:px-20 py-4 flex items-center justify-between">
      
      {/* LOGO */}
      <Link href="/" className="text-2xl font-bold">
        ShopSphere
      </Link>

      {/* LINKS */}
      <div className="flex items-center gap-8">
        <Link href="/" className="hover:text-gray-600">
          Home
        </Link>

        {/* CATEGORY DROPDOWN */}
        <div className="relative group">
          <button className="hover:text-gray-600">
            Category
          </button>

          <div className="absolute hidden group-hover:block top-6 left-0 bg-white border rounded-md shadow-md w-44">
            <Link
              href="/product/hoodie"
              className="block px-4 py-2 hover:bg-gray-100"
            >
              Hoodie
            </Link>

            <span className="block px-4 py-2 text-gray-400 cursor-not-allowed">
              T-Shirt (Coming Soon)
            </span>
            <span className="block px-4 py-2 text-gray-400 cursor-not-allowed">
              Shirt (Coming Soon)
            </span>
            <span className="block px-4 py-2 text-gray-400 cursor-not-allowed">
              Pant (Coming Soon)
            </span>
          </div>
        </div>

        <Link href="/about" className="hover:text-gray-600">
          About Us
        </Link>
      </div>

      {/* AUTH */}
      <div>
        {user?.name ? (
          <span className="font-medium">
            Hi, {user.name}
          </span>
        ) : (
          <Link
            href="/login"
            className="border px-4 py-2 rounded-md hover:bg-black hover:text-white transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
