import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { MyStore } from "../context/MyContext";
import ProductsCard from "../components/Productscard";
import { Search, ShoppingCart, Star, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router";

const Shop = () => {
  const { productsData, setProductsData,cartItems} = useContext(MyStore);
  let navigate = useNavigate();

  let getProductsData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProductsData(res.data);
    } catch (error) {
      console.log("error in api side" + error);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  const CATEGORIES = [
    "All Categories",
    "men's clothing",
    "jewelery",
    "electronics",
    "women's clothing",
  ];
  const SORTS = [
    "Featured",
    "Price: Low to High",
    "Price: High to Low",
    "Top Rated",
  ];
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("Featured");

  console.log(category);

  const suggestions = productsData.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  const filtered = productsData.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All Categories" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filtered];

  switch (sort) {
    case "Price: Low to High":
      sortedProducts.sort((a, b) => a.price - b.price);
      break;

    case "Price: High to Low":
      sortedProducts.sort((a, b) => b.price - a.price);
      break;

    case "Top Rated":
      sortedProducts.sort((a, b) => b.rating.rate - a.rating.rate);
      break;

    default:
      break; // Featured (original order)
  }

  return (
    < div className="min-h-screen flex flex-col gap-15 bg-midnight">
    <div className="min-h-screen  px-37 flex flex-col gap-8">
      {/* Header */}
      <div className="mt-8 text-white">
        <h1 className="text-4xl font-bold tracking-wide">All Products</h1>
        <p className="text-neutral-400 mt-2">
          {filtered.length} products found
        </p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col md:flex-row gap-4 border border-white rounded-2xl p-3">
        {/* Search Bar */}
        <div className="relative flex-1">
          <div className="flex items-center gap-3 bg-black border border-neutral-700 focus-within:border-lime-400 rounded-full px-5 py-3 transition-colors">
            <Search size={18} className="text-neutral-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent outline-none w-full text-sm text-white placeholder:text-neutral-500"
            />
          </div>

          {/* Search Suggestions */}
          {search && suggestions.length > 0 && (
            <div className="absolute top-14 left-0 w-full bg-neutral-900 border border-neutral-700 rounded-xl overflow-hidden z-50 shadow-xl">
              {suggestions.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`../detail/${product.id}`)}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-neutral-800 cursor-pointer"
                >
                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-10 h-10 object-contain rounded"
                  />

                  {/* Product Name */}
                  <div>
                    <p className="text-white text-sm line-clamp-1">
                      {product.title}
                    </p>

                    <p className="text-lime-400 text-xs">${product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Category Dropdown */}
        <div className="relative flex items-center">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full md:w-auto bg-black border border-neutral-700 text-white rounded-full pl-5 pr-10 py-3 text-sm font-medium outline-none cursor-pointer focus:border-lime-400 appearance-none transition-colors"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-neutral-900 text-white">
                {c}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-4 pointer-events-none text-neutral-400"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative flex items-center">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full md:w-auto bg-black border border-neutral-700 text-white rounded-full pl-5 px-3 py-3 text-sm font-medium outline-none cursor-pointer focus:border-lime-400 appearance-none transition-colors"
          >
            {SORTS.map((s) => (
              <option key={s} value={s} className="bg-neutral-900 text-white">
                {s}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-4 pointer-events-none text-neutral-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-5 gap-5">
        {sortedProducts.map((val) => {
          let isInCart = cartItems.find((elem)=>elem.id === val.id)
          return <ProductsCard key={val.id} product={val} isInCart={isInCart} />
        })}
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

export default Shop;
