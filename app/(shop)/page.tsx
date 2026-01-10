import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-20 py-20 items-center">
        
        {/* LEFT CONTENT */}
        <div className="space-y-0 py-30">
          <span className="inline-block bg-black text-white text-sm px-4 py-1 rounded-full">
            New Drop 🔥
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Oversized Hoodie <br />
            <span className="text-gray-500">Built for Comfort</span>
          </h1>

          <p className="text-gray-600 text-lg max-w-md">
            Premium cotton. Perfect fit. Everyday essential.
            Designed for comfort, styled for confidence.
          </p>

          <div className="flex items-center gap-4 my-5">
            <Link
              href="/product/hoodie"
              className="bg-black text-white px-8 py-4 rounded-lg text-lg font-medium hover:opacity-90 transition"
            >
              Buy Now
            </Link>

            <span className="text-xl font-semibold">₹1999</span>
          </div>

          {/* TRUST BADGES */}
          <div className="flex gap-6 text-sm text-gray-500 my-5">
            <span>✔ Free Shipping</span>
            <span>✔ Easy Returns</span>
            <span>✔ Secure Payment</span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-full rounded-2xl">
          <Image
            src="/hoodie.png"
            alt="Oversized Hoodie"
            fill
            priority
            className="object-cover center rounded-2xl w-[70%] h-[82%]"
          />
        </div>
      </section>
    </main>
  );
}
