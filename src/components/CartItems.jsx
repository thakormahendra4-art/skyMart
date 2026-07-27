import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { FaTrashRestore } from "react-icons/fa";

const CartItems = () => {
  const { isCartOpen, setIsCartOpen, cartItems, setCartItems, total,incrementQuantity,
         decrementQuantity} =
    useContext(MyStore);

  const checkOut = () => {
    setCartItems([]);
    setIsCartOpen(false);
    toast.success("Order Placed...");
  };

  const clearItems = () => {
    // localStorage.removeItem("cartItems")
    setCartItems([]);
    toast.warning("Clear cart items...");
  };
  
  const singleItemDelete = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
    toast.success("Clear cart items...");
};

  

  return (
    <>
      {/* Background */}
      <div
        className={`fixed inset-0 bg-black/60 transition-all duration-300 ${
          isCartOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-[430px] bg-[#111] border-l border-gray-700 transition-transform duration-300 z-50 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h1 className="text-white text-2xl font-semibold">
            Cart {cartItems.length}
          </h1>

          <button onClick={() => setIsCartOpen(false)}>
            <X className="text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Items */}
        <div className="p-5 flex-1 overflow-y-auto h-screen scrollbar-none">
          {cartItems.length === 0 ? (
            <div className="text-center mt-24">
              <h2 className="text-xl text-white">Your cart is empty</h2>

              <p className="text-gray-500 mt-2">
                Add some products to get started.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 border border-gray-700 rounded-2xl p-4 mb-4"
              >
                <img
                  src={item.image}
                  className="w-20 h-20 object-contain bg-white rounded-xl"
                />

                <div className="flex flex-col gap-2">
                  <h2 className="text-white">{item.title}</h2>

                  <p className="text-lime-400 font-bold">${item.price}</p>
                

                {/* Quantity */}
                <div className="flex gap-4 items-center  text-white rounded-lg  w-60">
                  <div className="flex gap-2 items-center">
                  <button
                    onClick={() => decrementQuantity(item.id)}
                    className="px-2 py-1 text-sm border border-white rounded"
                  >
                    -
                  </button>
                  <span className="px-2">{item.quantity}</span>
                  <button
                    onClick={() => incrementQuantity(item.id)}
                    className="px-1 py-1 text-sm border border-white rounded"
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button onClick={() => singleItemDelete(item.id)} className="text-red-500 hover:text-red-700 text-xl ml-30">
                  <FaTrashRestore />
                </button>
                </div>

              </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="fixed bottom-0 w-full border-t border-gray-700 p-6 space-y-5 bg-midnight ">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-lg">Total</span>

            <span className="text-3xl font-bold text-white">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            onClick={checkOut}
            className="w-full bg-lime-400 text-black py-3 rounded-xl font-semibold hover:bg-lime-300 transition"
          >
            Checkout →
          </button>

          <button
            onClick={clearItems}
            className="w-full border border-red-500 text-red-400 py-3 rounded-xl hover:bg-red-500 hover:text-white transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default CartItems;
