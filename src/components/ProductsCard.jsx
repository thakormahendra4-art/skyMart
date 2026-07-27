import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";
const ProductsCard = ({ product,isInCart }) => {
  
  let navigate = useNavigate();

  const {cartItems,setCartItems} = useContext(MyStore);


  localStorage.setItem("cartItems", JSON.stringify(cartItems));


  return (
    <div className="bg-midnight text-white ">
      {/* Product Card */}

      <div
        className="
        max-w-sm
        h-[380px]
        bg-[#161616]
        border border-gray-800
        rounded-3xl
        overflow-hidden
        hover:border-lime-400
        transition
        duration-300
        group
      "
      >
        {/* Image */}
        <div
          onClick={() => navigate(`../detail/${product.id}`)}
          className="
          bg-white
          h-38
          flex
          items-center
          justify-center
          p-8
        "
        >
          <img
            src={product.image}
            alt={product.title}
            className="
              h-30
              object-contain
              group-hover:scale-110
              transition
              duration-300
            "
          />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-2">
          <span
            className="
            w-fit
            bg-lime-400
            text-black
            px-3
            py-1
            rounded-full
            text-xs
            font-bold
            
          "
          >
            {product.category}
          </span>

          <h2
            className="
            text-ls
            font-bold
            mt-4
            line-clamp-2
             h-18
             w-full
             text-hide
          "
          >
            {product.title}
          </h2>

          {/* Rating */}
          <div
            className="
            flex
            items-center
            gap-2
           
          "
          >
            <span className="text-yellow-400">★ {product.rating?.rate}</span>

            <span className="text-gray-500">
              ({product.rating?.count} reviews)
            </span>
          </div>

          {/* Price + Button */}
          <div
            className="
            flex
            items-center
            justify-between
          "
          >
            <h3
              className="
              text-2xl
              font-bold
              text-lime-400
            "
            >
              ${product.price}
            </h3>

           {isInCart?( <button
              className="
              bg-green-400
              text-black
              text-xs
              px-7
              py-2
              rounded-xl
              font-bold
              hover:bg-lime-300
              transition
            "
            >
              Added
            </button>):(<button

             onClick={() => setCartItems((prev) => [...prev, {...product,quantity:1}])}
              className="
              bg-lime-400
              text-black
              text-xs
              px-5
              py-2
              rounded-xl
              font-bold
              hover:bg-lime-300
              transition
            " >
              Add Cart
            </button>)}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
