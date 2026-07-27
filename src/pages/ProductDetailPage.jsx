import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  Star,
  ShoppingCart,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ProductDetailPage = () => {
  const { id } = useParams();

  const [singleProductData, setSingleProductData] = useState({});

  const getSingleProductData = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );

      setSingleProductData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProductData();
  }, [id]);

  return (
    <div className="max-h-screen bg-[#0f0f0f] text-white px-10 py-8 overflowy-hiden">

      {/* Breadcrumb */}
      <div className="text-gray-400 mb-8">
        ← Products / {singleProductData.category} /{" "}
        <span className="text-white">{singleProductData.title}</span>
      </div>

      <div className="grid grid-cols-2 gap-12">

        {/* Left Side */}
        <div className="bg-white rounded-3xl p-10 flex justify-center items-center h-[100%]">
          <img
            src={singleProductData.image}
            alt={singleProductData.title}
            className="w-[350px] h-[420px] object-contain"
          />
        </div>

        {/* Right Side */}
        <div>

          {/* Category */}
          <span className="bg-lime-400/20 text-lime-400 px-4 py-1 rounded-full text-sm">
            {singleProductData.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl font-bold mt-5">
            {singleProductData.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star
                key={item}
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}

            <span className="font-semibold ml-2">
              {singleProductData.rating?.rate}
            </span>

            <span className="text-gray-400">
              ({singleProductData.rating?.count} Reviews)
            </span>
          </div>

          <hr className="border-gray-700 my-3" />

          {/* Price */}
          <h2 className="text-3xl font-bold text-lime-400">
            ${singleProductData.price}
          </h2>

          <hr className="border-gray-700 my-3" />

          {/* Description */}
          <p className="text-gray-400 leading-8">
            {singleProductData.description}
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">

            <button className="flex-1 bg-lime-400 text-black py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-lime-300 transition">
              <ShoppingCart size={20} />
              Add to Cart
            </button>

            <button className="border border-gray-700 rounded-2xl p-3 hover:bg-gray-900">
              <Heart />
            </button>

          </div>

          {/* Features */}

          <div className="grid grid-cols-3 gap-4 mt-4">

            <div className="border border-gray-700 rounded-2xl p-4 text-center">
              <Truck className="mx-auto text-lime-400" />
              <h3 className="font-semibold mt-2">
                Free Delivery
              </h3>
              <p className="text-gray-400 text-sm">
                Orders over $50
              </p>
            </div>

            <div className="border border-gray-700 rounded-2xl p-4 text-center">
              <ShieldCheck className="mx-auto text-lime-400" />
              <h3 className="font-semibold mt-2">
                Secure Payment
              </h3>
              <p className="text-gray-400 text-sm">
                256-bit SSL
              </p>
            </div>

            <div className="border border-gray-700 rounded-2xl p-4 text-center">
              <RotateCcw className="mx-auto text-lime-400" />
              <h3 className="font-semibold mt-2">
                Easy Returns
              </h3>
              <p className="text-gray-400 text-sm">
                30-Day Return
              </p>
            </div>

          </div>


        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;