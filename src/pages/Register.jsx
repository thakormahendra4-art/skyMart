import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";

const Register = () => {
  const {registerUsers,setRegisterUsers,setLoggedInUser} = useContext(MyStore);

  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  
  const registerFormSubmit = (data) => {
    
    let arr =[...registerUsers, data]
    
    setRegisterUsers(arr);
    setLoggedInUser(data)
    localStorage.setItem("loggedInUser", JSON.stringify(data));
    localStorage.setItem("registerUsers", JSON.stringify(arr));
    toast.success("user registered successfully");
    navigate("/home")
    
    reset();
    
  };
  
  const password = watch("password");

  return (
    <div className="min-h-screen w-screen bg-[#0d0d0d] text-white flex flex-col items-center justify-center ">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-lime-400 flex items-center justify-center text-black text-2xl font-bold">
          ⚡
        </div>

        <h1 className="text-2xl font-bold">
          Sky<span className="text-lime-400">Mart</span>
        </h1>
      </div>

      {/* Register Card */}
      <div className="min-h-130 max-w-120 border border-gray-800 rounded-3xl p-8 bg-[#111111] flex flex-col ">
        <h2 className="text-2xl font-bold">Create account</h2>

        <p className="text-gray-500 mt-2">Join SkyMart and start shopping</p>

        <form onSubmit={handleSubmit(registerFormSubmit)} className="mt-6 space-y-4">
          {/* Name */}
          <input
            {...register("name")}
            type="text"
            placeholder="Full name"
            className="
            w-full
            bg-[#1c1c1c]
            border border-gray-700
            rounded-xl
            px-5 py-3
            text-gray-300
            outline-none
            focus:border-lime-400
            "
          />
          {/* Email */}
          <input
            {...register("email", {
              required: "Email is Required",
              pattern: {
                value:
                  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
                message: "plese Enter valid email",
              },
            })}
            type="email"
            placeholder="Email address"
            className="
            w-full
            bg-[#1c1c1c]
            border border-gray-700
            rounded-xl
            px-5 py-3
            text-gray-300
            outline-none
            focus:border-lime-400
            "
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}

          {/* Password */}
          <input
            {...register("password", {
              required: "password is Required",
              minLength: {
                value: 6,
                message: "Enter strong password above 6 dig",
              },
            })}
            type="password"
            placeholder="Password (min 6 chars)"
            className="
            w-full
            bg-[#1c1c1c]
            border border-gray-700
            rounded-xl
            px-5 py-3
            text-gray-300
            outline-none
            focus:border-lime-400
            "
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
          {/* Confirm Password */}
          <input
            {...register("confirmPass", {
              required: "password is Required",
              minLength: {
                value: 6,
                message: "Enter strong password above 6 dig",
              },
              validate: (value) =>
                value === password || "Passwords do not match",
            })}
            type="password"
            placeholder="Confirm password"
            className="
            w-full
            bg-[#1c1c1c]
            border border-gray-700
            rounded-xl
            px-5 py-3
            text-gray-300
            outline-none
            focus:border-lime-400
            "
          />
          {errors.confirmPass && (
            <p className="text-red-500">{errors.confirmPass?.message}</p>
          )}

          {/* Button */}
          <button
            className="
            w-full
            mt-3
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
            Create Account →
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-8 text-gray-500 text-sm">
          Already have an account?
          <button
            onClick={() => navigate("/")}
            className="text-lime-400 ml-2 font-semibold"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
