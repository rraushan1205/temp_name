import Image from "next/image";

export default function HoodiePage() {
  return (
    <main className="px-6 md:px-20 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* PRODUCT IMAGE */}
        <div className="relative w-full max-w aspect-square rounded-2xl bg-gray-100 overflow-hidden flex items-center justify-center">
          <Image
            src="/hoodie.png"
            alt="Product Image"
            fill
            className="object-contain p-3"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        </div>

        {/* PRODUCT DETAILS */}
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold">
            Oversized Black Hoodie
          </h1>

          <p className="text-gray-600">
            Premium cotton oversized hoodie designed for all-day comfort.
            Minimal look. Maximum vibe.
          </p>

          <p className="text-2xl font-semibold">₹1999</p>

          {/* SIZE SELECTOR */}
          <div>
            <h3 className="font-medium mb-2">Size</h3>
            <div className="flex gap-3">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className="border px-4 py-2 rounded-md hover:border-black hover:bg-black hover:text-white transition"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR SELECTOR */}
          <div>
            <h3 className="font-medium mb-2">Color</h3>
            <div className="flex gap-3">
              <span className="w-8 h-8 rounded-full bg-black border cursor-pointer" />
              <span className="w-8 h-8 rounded-full bg-gray-400 border cursor-pointer" />
            </div>
          </div>

          {/* ACTION BUTTON */}
          <button className="w-full md:w-auto bg-black text-white px-10 py-4 rounded-lg text-lg font-medium hover:opacity-90 transition">
            Add to Cart
          </button>

          {/* TRUST INFO */}
          <div className="text-sm text-gray-500 space-y-1">
            <p>✔ Free Shipping</p>
            <p>✔ 7-Day Easy Returns</p>
            <p>✔ Secure Payments</p>
          </div>
        </div>
      </div>
    </main>
  );
}
