"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { FiUploadCloud } from "react-icons/fi";
import { LuX } from "react-icons/lu";
import { MdLocationOn, MdAirplanemodeActive } from "react-icons/md";
import { FaBus, FaTrain, FaShip, FaTag, FaTicketAlt } from "react-icons/fa";
import { BsCalendarDateFill } from "react-icons/bs";
import { IoMdPerson } from "react-icons/io";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { uploadImage } from "@/components/uploadImage";
import GetClientToken from "@/lib/GetClientToken";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

const PERKS = [
  "AC",
  "Breakfast",
  "WiFi",
  "Power Outlet",
  "Lunch",
  "Dinner",
  "Snacks",
  "Blanket",
];

const TRANSPORT_TYPES = [
  { value: "bus", label: "Bus", icon: FaBus },
  { value: "train", label: "Train", icon: FaTrain },
  { value: "flight", label: "Flight", icon: MdAirplanemodeActive },
  { value: "launch", label: "Launch", icon: FaShip },
];

// ✅ Light & Dark Mode Compatible Classes
const inputClass =
  "w-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 border border-gray-300 dark:border-gray-700 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-[#6ac045] dark:focus:border-[#6ac045] focus:ring-1 focus:ring-[#6ac045] transition duration-200";

const labelClass =
  "text-sm font-semibold mb-1 block text-gray-700 dark:text-gray-300";

const iconClass =
  "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500";

const AddTickets = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const fraud = user?.fraute;
  const router = useRouter();

  const [ticketFile, setTicketFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [imageError, setImageError] = useState("");
  const [selectedPerks, setSelectedPerks] = useState([]);
  const [transport, setTransport] = useState("bus");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (file) => {
    if (!file?.type.startsWith("image/")) return;
    setTicketFile(file);
    setPreview(URL.createObjectURL(file));
    setImageError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileChange(file);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setTicketFile(null);
    setPreview(null);
    setImageError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const togglePerk = (perk) => {
    setSelectedPerks((prev) =>
      prev.includes(perk) ? prev.filter((p) => p !== perk) : [...prev, perk],
    );
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      let counts = await GetClientToken(`/api/allticketsemails/${user?.email}`);

      if (counts?.count > 3 && user?.ispremium === "free") {
        toast.error("Your free limit is over! Upgrade to Premium.");
        setLoading(false);
        return;
      }

      if (!ticketFile) {
        setImageError("Ticket image is required");
        setLoading(false);
        return;
      }

      const imageUrl = await uploadImage(ticketFile);

      const formData = {
        title: e.target.title.value,
        from: e.target.from.value,
        to: e.target.to.value,
        transportType: transport,
        price: e.target.price.value,
        quantity: e.target.quantity.value,
        present_quantity: e.target.quantity.value,
        departureDate: e.target.departureDate.value,
        perks: selectedPerks,
        image: imageUrl,
        vendorName: user?.name,
        vendorEmail: user?.email,
        status: "pending",
        adbatice: false,
        createdAt: new Date(),
      };

      const information = await MMiyotationApiClient(
        "/api/allticket",
        "POST",
        formData,
      );

      if (information?.acknowledged) {
        toast.success("Ticket added successfully!");
        router.push("/dashboard/vendor/myaddedticket");
      } else {
        toast.error("Failed to add ticket. Please try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4 py-10 transition-colors duration-300">
      <div className="w-full  mx-auto bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-800 transition-colors">
        {/* Header */}
        <div className="mb-6">
          <Link href="/">
            <div className="flex justify-center items-center gap-2 mb-2">
              <Image
                height={40}
                width={40}
                loading="eager"
                src="/logo.png"
                alt="logo"
                className="w-10 h-10 object-contain"
              />
              <p className="font-extrabold text-xl bg-[radial-gradient(circle,_#008cff,_#ff2600)] bg-clip-text text-transparent">
                TravelHub
              </p>
            </div>
          </Link>
          <p className="text-xs sm:text-sm text-center text-gray-400 dark:text-gray-500">
            Fill in the details below to list a new ticket.
          </p>
        </div>

        <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {/* Ticket Title */}
          <TextField isRequired name="title" type="text">
            <Label className={labelClass}>Ticket Title</Label>
            <div className="relative">
              <span className={iconClass}>
                <FaTicketAlt size={13} />
              </span>
              <Input
                placeholder="e.g. Dhaka to Cox's Bazar Express"
                className={inputClass}
              />
            </div>
            <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
          </TextField>

          {/* From / To */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField isRequired name="from" type="text">
              <Label className={labelClass}>From</Label>
              <div className="relative">
                <span className={iconClass}>
                  <MdLocationOn size={15} />
                </span>
                <Input placeholder="Dhaka" className={inputClass} />
              </div>
              <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
            </TextField>

            <TextField isRequired name="to" type="text">
              <Label className={labelClass}>To</Label>
              <div className="relative">
                <span className={iconClass}>
                  <MdLocationOn size={15} />
                </span>
                <Input placeholder="Cox's Bazar" className={inputClass} />
              </div>
              <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
            </TextField>
          </div>

          {/* Transport Type */}
          <div className="flex flex-col gap-1.5">
            <label className={labelClass}>Transport Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TRANSPORT_TYPES.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTransport(value)}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 text-xs font-semibold transition-all duration-200
                    ${
                      transport === value
                        ? "border-[#6ac045] bg-[#6ac045]/10 text-[#6ac045]"
                        : "border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 hover:border-[#6ac045]/50"
                    }`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Price / Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField isRequired name="price" type="number">
              <Label className={labelClass}>Price (per unit)</Label>
              <div className="relative">
                <span className={iconClass}>
                  <FaTag size={12} />
                </span>
                <Input placeholder="500" className={inputClass} />
              </div>
              <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
            </TextField>

            <TextField isRequired name="quantity" type="number">
              <Label className={labelClass}>Ticket Quantity</Label>
              <div className="relative">
                <span className={iconClass}>
                  <FaTicketAlt size={12} />
                </span>
                <Input placeholder="50" className={inputClass} />
              </div>
              <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
            </TextField>
          </div>

          {/* Departure Date & Time */}
          <TextField isRequired name="departureDate" type="datetime-local">
            <Label className={labelClass}>Departure Date & Time</Label>
            <div className="relative">
              <span className={iconClass}>
                <BsCalendarDateFill size={13} />
              </span>
              <Input className={inputClass} />
            </div>
            <FieldError className="text-red-500 dark:text-red-400 text-xs mt-1" />
          </TextField>

          {/* Perks */}
          <div className="flex flex-col gap-1.5">
            <label className={labelClass}>Perks</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PERKS.map((perk) => (
                <button
                  key={perk}
                  type="button"
                  onClick={() => togglePerk(perk)}
                  className={`py-2 px-2 rounded-xl border-2 text-xs font-semibold transition-all duration-200
                    ${
                      selectedPerks.includes(perk)
                        ? "border-[#6ac045] bg-[#6ac045]/10 text-[#6ac045]"
                        : "border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 hover:border-[#6ac045]/50"
                    }`}
                >
                  {perk}
                </button>
              ))}
            </div>
          </div>

          {/* Image Upload */}
          <div className="flex flex-col gap-1">
            <label className={labelClass}>Ticket Image</label>
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`relative flex items-center justify-center gap-2 rounded-xl border-2 border-dashed py-5 px-4 cursor-pointer transition-all duration-200
                ${
                  dragOver
                    ? "border-[#6ac045] bg-[#6ac045]/10"
                    : preview
                      ? "border-[#6ac045]/40 bg-gray-50 dark:bg-gray-800/20"
                      : "border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30 hover:border-[#6ac045]/60"
                }`}
            >
              {preview ? (
                <div className="flex items-center gap-3 w-full">
                  <img
                    src={preview}
                    alt="preview"
                    className="w-14 h-14 rounded-xl object-cover border-2 border-[#6ac045]/50 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
                      {ticketFile?.name}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                      {ticketFile
                        ? (ticketFile.size / 1024).toFixed(1) + " KB"
                        : ""}
                    </p>
                    <p className="text-xs text-[#6ac045] mt-1 font-medium">
                      Click to change
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 rounded-lg bg-red-500/10 text-red-500 dark:text-red-400 hover:bg-red-500/20 transition flex-shrink-0"
                  >
                    <LuX size={14} />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="p-3 rounded-full bg-[#6ac045]/10 text-[#6ac045] mb-2">
                    <FiUploadCloud size={22} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <span className="text-[#6ac045] font-semibold">
                        Click to upload
                      </span>{" "}
                      or drag & drop
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      PNG, JPG, WEBP up to 5MB
                    </p>
                  </div>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileChange(f);
                }}
                className="hidden"
              />
            </div>
            {imageError && (
              <p className="text-red-500 dark:text-red-400 text-xs mt-1">
                {imageError}
              </p>
            )}
          </div>

          {/* Vendor Info readonly */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Vendor Name</label>
              <div className="relative">
                <span className={iconClass}>
                  <IoMdPerson size={15} />
                </span>
                <input
                  readOnly
                  value={user?.name ?? ""}
                  className="w-full bg-gray-100 dark:bg-gray-800/80 text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-800 rounded-xl pl-9 pr-4 py-3 text-sm cursor-not-allowed"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Vendor Email</label>
              <div className="relative">
                <span className={iconClass}>
                  <IoMdPerson size={15} />
                </span>
                <input
                  readOnly
                  value={user?.email ?? ""}
                  className="w-full bg-gray-100 dark:bg-gray-800/80 text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-800 rounded-xl pl-9 pr-4 py-3 text-sm cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || fraud}
            className="w-full mt-2 py-3 rounded-xl font-bold text-white text-sm bg-[#6ac045] hover:bg-[#5aa838] active:scale-[0.99] transition-all duration-200 shadow-lg shadow-green-500/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            {fraud
              ? "You are Restricted (Fraud)"
              : loading
                ? "Adding Ticket..."
                : "Add Ticket"}
          </button>
        </Form>
      </div>
    </div>
  );
};

export default AddTickets;
