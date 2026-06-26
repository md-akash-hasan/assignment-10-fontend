"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { MdArrowDropDown } from "react-icons/md";

import { LuX as LuXIcon } from "react-icons/lu";
import { FiUploadCloud } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import {
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { toast } from "react-toastify";
import { uploadImage } from "@/components/uploadImage";
import { authClient } from "@/lib/auth-client";

const SignUpPage = () => {
  const router = useRouter();
  const [role, setRole] = useState("user");
  const [profileFile, setProfileFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [imageError, setImageError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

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

    setLoading(true);
    try {
      let imageUrl = await uploadImage(profileFile);

      const formData = {
        name: e.target.fullName.value,
        email: e.target.email.value,
        password: e.target.password.value,
        role: role,
        profileImage: imageUrl,
        ispremium: "free",
        fraute: false,
      };

      const { data, error } = await authClient.signUp.email({
        ...formData,
      });

      if (!error) {
        toast.success("User creation successful!");
        router.push("/");
      } else {
        toast.error(`${error.message} !!`);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong during signup.");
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
          {/* Full Name */}
          <TextField isRequired name="fullName" type="text">
            <Label className="text-sm font-semibold mb-1 block text-gray-700 dark:text-gray-300">
              Full Name
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                <FaUser size={13} />
              </span>
              <Input
                placeholder="John Doe"
                className="w-full bg-gray-50 dark:bg-gray-800/50 placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700/80 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 transition"
              />
            </div>
            <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
          </TextField>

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

          {/* Profile Image Drag & Drop Upload */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Profile Image
            </label>

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed py-4 px-4 cursor-pointer transition-all duration-200
                ${
                  dragOver
                    ? "border-purple-500 bg-purple-500/10"
                    : preview
                      ? "border-purple-500/40 bg-gray-50 dark:bg-gray-800/40"
                      : "border-gray-200 dark:border-gray-700/80 bg-gray-50 dark:bg-gray-800/30 hover:border-purple-500/60 dark:hover:border-purple-500/50 hover:bg-gray-100 dark:hover:bg-gray-800/50"
                }`}
            >
              {preview ? (
                <div className="flex items-center gap-3 w-full">
                  <img
                    src={preview}
                    alt="preview"
                    className="w-14 h-14 rounded-xl object-cover border-2 border-purple-500/50 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold truncate text-gray-800 dark:text-gray-200">
                      {profileFile?.name}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                      {profileFile
                        ? (profileFile.size / 1024).toFixed(1) + " KB"
                        : ""}
                    </p>
                    <p className="text-xs text-purple-500 dark:text-purple-400 font-medium mt-1">
                      Click to change image
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/70 transition flex-shrink-0"
                  >
                    <LuXIcon size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-2.5 rounded-full bg-purple-50 dark:bg-purple-950/50 text-purple-500 dark:text-purple-400">
                    <FiUploadCloud size={20} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <span className="text-purple-600 dark:text-purple-400 font-semibold">
                        Click to upload
                      </span>{" "}
                      or drag & drop
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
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
            <p className="text-red-500 dark:text-red-400 text-xs mt-0.5">
              {imageError}
            </p>
          )}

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

          {/* Select Role Dropdown */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Select Role
            </label>
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full appearance-none bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/80 text-gray-800 dark:text-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 transition cursor-pointer"
              >
                <option value="user" className="dark:bg-gray-900">
                  User
                </option>
                <option value="vendor" className="dark:bg-gray-900">
                  Vendor
                </option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none">
                <MdArrowDropDown size={20} />
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl font-bold text-white text-sm bg-[#6ac045] hover:bg-[#5aa838] transition-all duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </Form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
          <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold">
            or sign up with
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

        {/* Redirect Login Link */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Already have an account?{" "}
          <a
            href="/auth/login"
            className="text-pink-500 dark:text-pink-400 hover:underline font-bold transition"
          >
            Log In
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
