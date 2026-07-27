import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";

const Login = () => {

  const {registerUsers, setLoggedInUser} = useContext(MyStore)

  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();


  const loginFormSubmit = (data)=>{


    let user = registerUsers.find((val) => {
      return val.email === data.email && val.password === data.password;

    });

    
    if(!user) {
      toast.error("Incorrect email and password")
      reset()
      return;
    }
    
    setLoggedInUser(user)

    localStorage.setItem("loggedInUser", JSON.stringify(user));

    // toast.success("User loggedin");
 
    navigate("/home");
    
    reset()

  }

  return (
    <div className="min-h-screen w-screen bg-[#0d0d0d] text-white flex">
      {/* Left Section */}
      <div className="w-1/2 border-r border-gray-700 p-12 flex flex-col justify-between">
        {/* Logo */}
         {/* Logo */}
      <div className="mb-8 flex items-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-lime-400 flex items-center justify-center text-black text-2xl font-bold">
          ⚡
        </div>

        <h1 className="text-2xl font-bold">
          Sky<span className="text-lime-400">Mart</span>
        </h1>
      </div>

        {/* Content */}
        <div>
          <p className="text-lime-400 font-semibold tracking-wider">
            WELCOME BACK
          </p>

          <h2 className="text-6xl font-bold mt-5 leading-tight">
            Shop the future.
            <br />
            <span className="text-lime-400">Today.</span>
          </h2>

          <p className="text-gray-400 mt-8 text-lg max-w-md">
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>

          {/* Stats */}
          <div className="flex gap-5 mt-12">
            <div className="border border-gray-600 rounded-xl p-6 w-48 text-center">
              <h3 className="text-lime-400 text-2xl font-bold">20K+</h3>
              <p className="text-gray-500">Products</p>
            </div>

            <div className="border border-gray-600 rounded-xl p-6 w-48 text-center">
              <h3 className="text-lime-400 text-2xl font-bold">50K+</h3>
              <p className="text-gray-500">Users</p>
            </div>

            <div className="border border-gray-600 rounded-xl p-6 w-48 text-center">
              <h3 className="text-lime-400 text-2xl font-bold">4.9★</h3>
              <p className="text-gray-500">Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Login */}
      <div className="w-1/2 flex items-center justify-center">
        <div className="border border-gray-800 rounded-3xl p-8 max-w-[450px]">
          <h1 className="text-2xl font-bold">Sign in</h1>

          <p className="text-gray-500 mt-2">
            Enter your credentials to continue
          </p>

          <form onSubmit={handleSubmit(loginFormSubmit)} className="mt-8 space-y-5">
             {errors.password  && (<p className="text-red-100 text-sm mt-1 border border-red-500 p-3 rounded-xl bg-red-900">{errors.password.message}</p>)}
            <input
              {...register("email",{
                required:"Enter email"
              })}
              type="email"
              placeholder="Email address"
              className="
              w-full 
              bg-[#1c1c1c]
              border border-gray-700
              rounded-xl
              px-5 py-3
              outline-none
              focus:border-lime-400
              "
            />

            <input
              {...register("password",{
                 required:"Enter password"
              })}
              type="password"
              placeholder="Password"
              className="
              w-full 
              bg-[#1c1c1c]
              border border-gray-700
              rounded-xl
              px-5 py-3
              outline-none
              focus:border-lime-400
              "
            />

            <button 
              className="
              w-full
              bg-lime-400
              text-black
              py-3
              rounded-xl
              font-bold
              text-lg
              hover:bg-lime-300
              transition
              "
            >
              Sign in →
            </button>
          </form>

          <p className="text-center text-gray-500 mt-6 text-sm">
            Don't have an account?
            <button
              onClick={()=> navigate("/register")}
              className="text-lime-400 ml-2 font-semibold"
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
