"use client";

import React, { useState, useRef } from "react";
import {
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";

// import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { redirect } from "next/navigation";
import { uploadImage } from "@/components/uploadImage";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";

const LoginPage = () => {
  const [loading, setloading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setloading(true);

    const formData = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    console.log(formData);
    // const formData = new FormData(e.currentTarget);
    // if (profileFile) formData.append("profileImage", profileFile);
    // formData.append("role", role);
    // alert(`Submitted! File: ${profileFile?.name ?? "none"}, Role: ${role}`);
    // let formdatas = Object.fromEntries(formData.entries());
    // console.log(formdatas);

    const { data, error } = await authClient.signIn.email({
      ...formData,
    });
    console.log(data, error);
    if (!error) {
      setloading(false);
      toast.success("user create Successful");
      redirect("/");
    } else {
      toast.error(` ${error.message} !!`);
      setloading(false);
    }
  };

  let GoogleSubmit = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <div className="min-h-screen bg-white  flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-gray-200  rounded-2xl p-8 shadow-2xl border border-[#ffffff10]">
        {/* Header */}
        <div className="">
          <div className="flex justify-center items-center ">
            <Image
              height={60}
              width={60}
              loading="eager"
              src="/logo.png"
              alt="logo"
            />
            <p className="font-bold bg-[radial-gradient(circle,_#008cff,_#ff2600)] bg-clip-text text-transparent">
              TravelHub
            </p>
          </div>
          <p className="text-sm text-center mb-1">
            Easy Online Booking for Train, Bus, Flight & Launch Tickets.
          </p>
        </div>

        <Form className="flex flex-col gap-5" onSubmit={onSubmit}>
          {/* Email */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value))
                return "Please enter a valid email address";
              return null;
            }}
          >
            <Label className="text-sm font-semibold  mb-1 block">
              Email Address
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                <FaEnvelope size={13} />
              </span>
              <Input
                placeholder="john@example.com"
                className="w-full bg-gray-300  placeholder-gray-500 border border-[#ffffff15] rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition"
              />
            </div>
            <FieldError className="text-red-400 text-xs mt-1" />
          </TextField>

          {/* Password */}
          <TextField
            isRequired
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8)
                return "Password must be at least 8 characters";
              if (!/[A-Z]/.test(value))
                return "Must contain at least one uppercase letter";
              if (!/[0-9]/.test(value))
                return "Must contain at least one number";
              return null;
            }}
          >
            <Label className="text-sm font-semibold mb-1 block">Password</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                <FaLock size={13} />
              </span>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-gray-300  placeholder-gray-500 border border-[#ffffff15] rounded-xl pl-9 pr-10 py-3 text-sm focus:outline-none focus:border-purple-500 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <IoIosEyeOff size={14} />
                ) : (
                  <IoIosEye size={14} />
                )}
              </button>
            </div>
            <Description className=" text-xs  mt-1">
              Min 8 chars, 1 uppercase, 1 number
            </Description>
            <FieldError className="text-red-400 text-xs mt-1" />
          </TextField>

          {/* Select Role */}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-1 py-3 rounded-xl font-semibold text-white text-sm bg-[#6ac045] hover:bg-[#5aa838] transition-all duration-200 shadow-lg shadow-purple-900/30 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {loading ? (
              "Loading..."
            ) : (
              <div className="flex justify-center items-center gap-1">
                LOGIN <FaArrowRight size={12} />
              </div>
            )}
          </button>
        </Form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-[#ffffff15]" />
          <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">
            or sign up with
          </span>
          <div className="flex-1 h-px bg-[#ffffff15]" />
        </div>

        {/* Google OAuth */}
        <button
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-[#ffffff15] bg-gray-300 text-sm  hover:border-purple-500 font-medium hover:font-bold transition-all duration-200"
          onClick={GoogleSubmit}
        >
          <FcGoogle size={20} className="text-red-400" />
          <span>Google</span>
        </button>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          No Acount Create an account?{" "}
          <a
            href="/auth/singup"
            className="text-pink-400 hover:text-pink-300 font-medium transition"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
