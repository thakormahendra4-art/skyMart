import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";
import { useNavigate } from "react-router";
import { Zap,ShieldCheck, BadgePercent} from "lucide-react";

const Home = () => {
  const { loggedInUser,cartItems,total} = useContext(MyStore);

  const navigate = useNavigate();

  return (
    < div className="min-h-screen flex flex-col gap-15 bg-midnight">
    <div className="min-h-screen  text-white px-37 py-8 space-y-8">
      {/* Hero Section */}
      <div className="border border-white rounded-3xl p-10 flex justify-between items-center bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:40px_40px]">
        {/* Left */}
        <div className="max-w-2xl">
          <p className="text-lime-400 uppercase tracking-widest font-semibold">
            Good Afternoon 👋
          </p>

          <h1 className="text-5xl font-semibold mt-2 leading-[3rem] w-125">
            Welcome back,
            <div className="text-lime-400">{loggedInUser.name}!</div>
          </h1>

          <p className="text-gray-400 mt-2 text-md w-110">
            Discover today's picks — hand-curated products across electronics,
            fashion and more.
          </p>

          <div className="flex gap-5 mt-10">
            <button
              onClick={() => navigate("shop")}
              className="bg-lime-400 text-black text-sm px-6 py-3 rounded-2xl font-semibold hover:bg-lime-300 transition"
            >
              Shop Now →
            </button>

            <button
              onClick={() => navigate("shop")}
              className="border border-gray-600 text-sm px-6 py-3 rounded-2xl hover:border-lime-400 transition"
            >
              View All Products
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-5">
          <div className="bg-lime-900/30 border border-lime-600 rounded-3xl p-4 w-38 text-center">
            <h1 className="text-3xl font-bold text-lime-400">20+</h1>
            <p className="text-gray-300 mt-2 text-xs">Products Available</p>
          </div>

          <div className="border border-gray-600 rounded-3xl p-4 w-38 text-center">
            <h1 className="text-3xl font-semibold">Free</h1>
            <p className="text-gray-400 text-xs mt-2">Delivery on ₹999+</p>
          </div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="border border-white rounded-3xl p-8 hover:border-lime-400 transition flex gap-5 ">
          <div className="w-11 h-11 rounded-xl bg-lime-900 flex items-center justify-center text-lime-400 text-xl">
            📦
          </div>

          <div>
            <h2 className="text-2xl font-bold ">{cartItems.length}</h2>

            <p className="text-sm ">Cart Items</p>

            <span className="text-gray-500 text-xs">In your bag</span>
          </div>
        </div>

        <div className="border border-white rounded-3xl p-8 hover:border-lime-400 transition flex gap-5">
          <div className="w-11 h-11 rounded-xl bg-blue-900 flex items-center justify-center text-xl">
            📈
          </div>

          <div>
            <h2 className="text-2xl font-bold ">${total.toFixed(2)}</h2>

            <p className="text-sm ">Cart Value</p>

            <span className="text-gray-500 text-xs">Ready to checkout</span>
          </div>
        </div>

        <div className="border border-white rounded-3xl p-8 hover:border-lime-400 transition flex gap-5">
          <div className="w-14 h-14 rounded-xl bg-yellow-900 flex items-center justify-center text-2xl">
            ⭐
          </div>

          <div>
            <h2 className="text-2xl font-bold ">5</h2>

            <p className="text-sm ">Top Products</p>

            <span className="text-gray-500 text-xs">Highly rated</span>
          </div>
        </div>

        <div className="border border-white rounded-3xl p-8 hover:border-lime-400 transition flex gap-5">
          <div className="w-14 h-14 rounded-xl bg-purple-900 flex items-center justify-center text-2xl">
            🏷
          </div>

          <div>
            <h2 className="text-2xl font-bold">5</h2>

            <p className="text-sm ">Categories</p>

            <span className="text-gray-500 text-xs">Explore now</span>
          </div>
        </div>
      </div>

      {/* Category Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Shop by Category</h1>

          <button onClick={() => navigate("shop")} className="text-lime-400">View All →</button>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {[
            "Electronics",
            "Fashion",
            "Jewellery",
            "Men",
            "Women",
            "Accessories",
          ].map((item) => (
            <div
              onClick={() => navigate("shop")}
              key={item}
              className="bg-white  text-black border border-white rounded-3xl h-32 flex items-center justify-center text-xl font-semibold hover:border-lime-400 hover:-translate-y-2 transition-all cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-20 ">
        <div className="h-19 w-full border border-white rounded-2xl flex items-center gap-4 px-5 py-5">
          <Zap size={25} className="text-lime-400" strokeWidth={2.5} />
          <div>
            <h1 className="text-sm font-bold">Fast Delivery</h1>
            <p className="text-xs text-gray-700">Same-day on select items</p>
          </div>
        </div>
        <div className="h-19 w-full border border-white rounded-2xl flex items-center gap-4 px-5 py-5">
          <ShieldCheck size={25} className="text-blue-400" strokeWidth={2.5} />
          <div>
            <h1 className="text-sm font-bold">Secure Payments</h1>
            <p className="text-xs text-gray-700">100% encrypted checkout</p>
          </div>
        </div>
        <div className="h-19 w-full border border-white rounded-2xl flex items-center gap-4 px-5 py-5">
          <BadgePercent size={25} className="text-emerald-400" strokeWidth={2.5} />
          <div>
            <h1 className="text-sm font-bold">Best Prices</h1>
            <p className="text-xs text-gray-700">Price-match guarantee</p>
          </div>
        </div>
        
      </div>

    </div>

      {/* Footer */}
      <footer className="pr-0 border-t w-full border-white py-8 text-center text-gray-500 bg-midnight flex flex-col gap-2">
        <h1 className="text-lime-500 text-xl">SkyMart</h1>
        <p className="text-xs text-gray-500 ">© 2025 SkyMart • Built with React + Redux + TanStack Query</p>
      </footer>
  </div>
  );
};

export default Home;
