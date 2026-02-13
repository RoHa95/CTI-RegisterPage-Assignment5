import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { registerSchema } from "../validations/RegesterSchema";

function RigesterForm() {
  const [success, setSeccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(registerSchema), mode: "onTouched" });

  const submitHandler = (data) => {
    console.log(data);
    setSeccess("Registration Successful!");
  };
  return (
    <div className="">
      <h1 className="p-2 text-2xl text-indigo-500">Register Form</h1>
      <div className="w-100 border-2 rounded-2xl p-10">
        <form onSubmit={handleSubmit(submitHandler)}>
          {success && <div className="text-green-600 bg-green-100 p-2">Registration Successful!</div>}
          <div className="flex flex-col mb-2">
            <label htmlFor="fullname" className="text-indigo-500">
              Full Name
            </label>
            <input
              className="w-full border rounded p-1 placeholder-gray-600"
              type="text"
              id="fullname"
              placeholder="enter your full name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <div className="bg-gray-200 px-1 mt-0.5 text-red-500">
                {errors.fullName.message}
              </div>
            )}
          </div>
          <div className="flex flex-col mb-2">
            <label htmlFor="email" className="text-indigo-500">
              Email
            </label>
            <input
              className="w-full border rounded p-1 placeholder-gray-600"
              type="email"
              id="email"
              placeholder="yourEmail@example.com"
              {...register("email")}
            />
            {errors.email && (
              <div className="bg-gray-200 px-1 mt-0.5 text-red-500">
                {errors.email.message}
              </div>
            )}
          </div>
          <div className="flex flex-col mb-2">
            <label htmlFor="password" className="text-indigo-500">
              Password
            </label>
            <input
              className="w-full border rounded p-1 placeholder-gray-600"
              type="password"
              id="password"
              placeholder="your password"
              {...register("password")}
            />
            {errors.password && (
              <div className="bg-gray-200 px-1 mt-0.5 text-red-500">
                {errors.password.message}
              </div>
            )}
          </div>
          <div className="flex flex-col mb-2">
            <label htmlFor="confirmPassword" className="text-indigo-500">
              Confirm Password
            </label>
            <input
              className="w-full border rounded p-1 placeholder-gray-600"
              type="password"
              id="confirmPassword"
              placeholder="repeat your password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <div className="bg-gray-200 px-1 mt-0.5 text-red-500">
                {errors.confirmPassword.message}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-x-2 mb-2">
            <div className="flex items-center">
              <label htmlFor="acceptruls" className="text-indigo-500">
                Accept Our Ruls
              </label>
              <input
                id="acceptruls"
                type="checkbox"
                {...register("acceptruls")}
              />
            </div>

            {errors.acceptruls && (
              <div className="bg-gray-200 px-1 mt-0.5 text-red-500">
                {errors.acceptruls.message}
              </div>
            )}
          </div>
          <button
            className="w-full bg-indigo-500 py-3 border border-indigo-500 text-white mt-6 hover:bg-white cursor-pointer hover:text-indigo-500"
            type="submit"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default RigesterForm;
