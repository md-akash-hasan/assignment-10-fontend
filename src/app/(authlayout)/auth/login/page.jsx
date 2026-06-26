"use client";

import React, { useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

const LoginPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      const { data, error } = await authClient.signIn.email({
        ...formData,
      });

      if (!error) {
        toast.success("Login Successful!");
        router.push("/");
      } else {
        toast.error(`${error.message} !!`);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong during login.");
    } finally {
      setLoading(false);
    }
  };

  const GoogleSubmit = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4 py-10 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <div className="w-full max-w-xl bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-100 dark:border-gray-800/60">
        {/* Header / Logo */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-center gap-1.5 mb-2">
            <Image
              height={50}
              width={50}
              loading="eager"
              src="/logo.png"
              alt="logo"
              className="object-contain"
            />
            <p className="font-extrabold text-2xl bg-[radial-gradient(circle,_#008cff,_#ff2600)] bg-clip-text text-transparent">
              TravelHub
            </p>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            Easy Online Booking for Train, Bus, Flight & Launch Tickets.
          </p>
        </div>

        {/* Form Container */}
        <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {/* Email Address */}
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
            <Label className="text-sm font-semibold mb-1 block text-gray-700 dark:text-gray-300">
              Email Address
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                <FaEnvelope size={13} />
              </span>
              <Input
                placeholder="john@example.com"
                className="w-full bg-gray-50 dark:bg-gray-800/50 placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700/80 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 transition"
              />
            </div>
            <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
          </TextField>

          {/* Password Section */}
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
            <Label className="text-sm font-semibold mb-1 block text-gray-700 dark:text-gray-300">
              Password
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                <FaLock size={13} />
              </span>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-gray-50 dark:bg-gray-800/50 placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700/80 rounded-xl pl-9 pr-10 py-3 text-sm focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition"
              >
                {showPassword ? (
                  <IoIosEyeOff size={16} />
                ) : (
                  <IoIosEye size={16} />
                )}
              </button>
            </div>
            <Description className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              Min 8 chars, 1 uppercase, 1 number
            </Description>
            <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
          </TextField>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl font-bold text-white text-sm bg-[#6ac045] hover:bg-[#5aa838] transition-all duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              "Logging in..."
            ) : (
              <div className="flex justify-center items-center gap-1.5">
                LOGIN <FaArrowRight size={12} />
              </div>
            )}
          </button>
        </Form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
          <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold">
            or sign in with
          </span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* Google OAuth Button */}
        <button
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-50 dark:bg-gray-800/40 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/80 hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-200"
          onClick={GoogleSubmit}
        >
          <FcGoogle size={20} />
          <span>Google</span>
        </button>

        {/* Redirect Signup Link */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Don't have an account?{" "}
          <a
            href="/auth/signup"
            className="text-pink-500 dark:text-pink-400 hover:underline font-bold transition"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
