"use client";
import { FaEye, FaEyeSlash, FaLock, FaMehRollingEyes } from "react-icons/fa";
import { useState } from "react";
import React, { useRef } from "react";
import {
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { FaUser, FaEnvelope, FaGoogle, FaTicketAlt } from "react-icons/fa";
import { MdArrowDropDown } from "react-icons/md";
import { LuX } from "react-icons/lu";
import { FiUploadCloud } from "react-icons/fi";

// import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { redirect } from "next/navigation";
import { uploadImage } from "@/components/uploadImage";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";

const SignUpPage = () => {
  const [role, setRole] = useState("user");
  const [profileFile, setProfileFile] = useState(null);

  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [imageError, setImageError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const fileInputRef = useRef(null);
  const [loading, setloading] = useState(false);

  const handleFileChange = (file) => {
    if (!file.type.startsWith("image/")) return;
    setProfileFile(file);
    setPreview(URL.createObjectURL(file));
    setImageError("");
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileChange(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileChange(file);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setProfileFile(null);
    setPreview(null);
    setImageError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!profileFile) {
      setImageError("Profile image is required");
      return;
    }
    setloading(true);
    let imageUrl = await uploadImage(profileFile);
    console.log(imageUrl);

    const formData = {
      name: e.target.fullName.value,
      email: e.target.email.value,
      password: e.target.password.value,
      role: role,
      profileImage: imageUrl,
      ispremium: "free",
      fraute: false,
    };
    console.log(formData);
    // const formData = new FormData(e.currentTarget);
    // if (profileFile) formData.append("profileImage", profileFile);
    // formData.append("role", role);
    // alert(`Submitted! File: ${profileFile?.name ?? "none"}, Role: ${role}`);
    // let formdatas = Object.fromEntries(formData.entries());
    // console.log(formdatas);

    const { data, error } = await authClient.signUp.email({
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
          {/* Full Name */}
          <TextField isRequired name="fullName" type="text">
            <Label className="text-sm font-semibold  mb-1 block">
              Full Name
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                <FaUser size={13} />
              </span>
              <Input
                placeholder="John Doe"
                className="w-full bg-gray-300  placeholder-gray-500 border border-[#ffffff15] rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition"
              />
            </div>
            <FieldError className="text-red-400 text-xs mt-1" />
          </TextField>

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

          {/* Profile Image Upload */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold ">Profile Image</label>

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`relative flex  items-center justify-center gap-2 rounded-xl border-2 border-dashed py-5 px-4 cursor-pointer transition-all duration-200
                ${
                  dragOver
                    ? "border-purple-500 bg-purple-500/10"
                    : preview
                      ? "border-purple-500/40 bg-gray-300"
                      : "border-[#ffffff20] bg-gray-300 hover:border-purple-500/60 hover:bg-gray-350/80"
                }`}
            >
              {preview ? (
                <div className="flex items-center gap-3 w-full">
                  <img
                    src={preview}
                    alt="preview"
                    className="w-14 h-14 rounded-xl object-cover border-2 border-purple-500/50 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm  font-medium truncate">
                      {profileFile?.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {profileFile
                        ? (profileFile.size / 1024).toFixed(1) + " KB"
                        : ""}
                    </p>
                    <p className="text-xs text-purple-400 mt-1">
                      Click to change
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition flex-shrink-0"
                  >
                    <LuX size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-3 rounded-full bg-purple-500/10 text-purple-400">
                    <FiUploadCloud size={22} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-white">
                      <span className="text-purple-500 font-medium">
                        Click to upload
                      </span>{" "}
                      or drag & drop
                    </p>
                    <p className="text-xs text-white mt-1">
                      PNG, JPG, WEBP up to 5MB
                    </p>
                  </div>
                </>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                className="hidden"
              />
            </div>
          </div>
          {imageError && (
            <p className="text-red-400 text-xs mt-1">{imageError}</p>
          )}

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
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold ">Select Role</label>
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full appearance-none bg-gray-300  border border-[#ffffff15] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition cursor-pointer"
              >
                <option value="user">User</option>
                <option value="vendor">Vendor</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <MdArrowDropDown size={20} />
              </span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-1 py-3 rounded-xl font-semibold text-white text-sm bg-[#6ac045] hover:bg-[#5aa838] transition-all duration-200 shadow-lg shadow-purple-900/30 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {loading ? "Loading.." : "Create Account"}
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
          Already have an account?{" "}
          <a
            href="/auth/login"
            className="text-pink-400 hover:text-pink-300 font-medium transition"
          >
            Log In
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
