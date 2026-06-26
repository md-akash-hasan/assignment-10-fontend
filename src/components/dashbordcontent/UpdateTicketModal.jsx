"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { FiUploadCloud } from "react-icons/fi";
import { LuX } from "react-icons/lu";
import { MdLocationOn, MdAirplanemodeActive } from "react-icons/md";
import { FaBus, FaTrain, FaShip, FaTag, FaTicketAlt } from "react-icons/fa";
import { BsCalendarDateFill } from "react-icons/bs";
import {
  Button,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  FieldError,
  useOverlayState,
} from "@heroui/react";
import { toast } from "react-toastify";
import { uploadImage } from "@/components/uploadImage";
// import mutationApi from "@/lib/miyotationapi";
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

const inputClass =
  "w-full bg-white text-gray-800 placeholder-gray-400 border border-gray-300 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-[#6ac045] focus:ring-1 focus:ring-[#6ac045] transition";
const labelClass = "text-sm font-semibold mb-1 block text-gray-700";
const iconClass = "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400";

const toDatetimeLocal = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
};

export function UpdateTicketModal({ ticket, isRejected, user }) {
  let fraud = user?.fraute;
  // console.log(isRejected);
  const router = useRouter();
  const modalState = useOverlayState({ defaultOpen: false });
  const [selectedPerks, setSelectedPerks] = useState(ticket?.perks || []);
  const [transport, setTransport] = useState(ticket?.transportType || "bus");
  const [ticketFile, setTicketFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const togglePerk = (perk) => {
    setSelectedPerks((prev) =>
      prev.includes(perk) ? prev.filter((p) => p !== perk) : [...prev, perk],
    );
  };

  const handleFileChange = (file) => {
    if (!file.type.startsWith("image/")) return;
    setTicketFile(file);
    setPreview(URL.createObjectURL(file));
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
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl = ticket?.image;
      if (ticketFile) {
        imageUrl = await uploadImage(ticketFile);
      }

      const formData = {
        title: e.target.title.value,
        from: e.target.from.value,
        to: e.target.to.value,
        transportType: transport,
        price: e.target.price.value,
        quantity: e.target.quantity.value,
        departureDate: e.target.departureDate.value,
        perks: selectedPerks,
        image: imageUrl,
      };

      const result = await MMiyotationApiClient(
        `/api/alltickets/${ticket._id}`,
        "PATCH",
        formData,
      );

      if (result?.matchedCount > 0) {
        toast.success("Ticket updated successfully!");
        modalState.close();
        // router.refresh();
        window.location.reload();
      } else {
        toast.error("Failed to update ticket.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal state={modalState}>
      <Button
        isDisabled={isRejected || fraud}
        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98] transition disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:active:scale-100"
      >
        <Pencil size={15} />
        {fraud ? "You are fraud" : "Update"}
      </Button>

      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-lg">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Update Ticket</Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-gray-500">
                Edit the ticket details below.
              </p>
            </Modal.Header>

            <Modal.Body className="p-6">
              <Surface variant="default">
                <form
                  id="update-ticket-form"
                  onSubmit={onSubmit}
                  className="flex flex-col gap-5"
                >
                  <TextField
                    isRequired
                    name="title"
                    type="text"
                    defaultValue={ticket?.title}
                  >
                    <Label className={labelClass}>Ticket Title</Label>
                    <div className="relative">
                      <span className={iconClass}>
                        <FaTicketAlt size={13} />
                      </span>
                      <Input className={inputClass} />
                    </div>
                    <FieldError className="text-red-400 text-xs mt-1" />
                  </TextField>

                  <div className="grid grid-cols-2 gap-3">
                    <TextField
                      isRequired
                      name="from"
                      type="text"
                      defaultValue={ticket?.from}
                    >
                      <Label className={labelClass}>From</Label>
                      <div className="relative">
                        <span className={iconClass}>
                          <MdLocationOn size={15} />
                        </span>
                        <Input className={inputClass} />
                      </div>
                      <FieldError className="text-red-400 text-xs mt-1" />
                    </TextField>

                    <TextField
                      isRequired
                      name="to"
                      type="text"
                      defaultValue={ticket?.to}
                    >
                      <Label className={labelClass}>To</Label>
                      <div className="relative">
                        <span className={iconClass}>
                          <MdLocationOn size={15} />
                        </span>
                        <Input className={inputClass} />
                      </div>
                      <FieldError className="text-red-400 text-xs mt-1" />
                    </TextField>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>Transport Type</label>
                    <div className="grid grid-cols-4 gap-2">
                      {TRANSPORT_TYPES.map(({ value, label, icon: Icon }) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setTransport(value)}
                          className={`flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-xs font-medium transition-all duration-200
                            ${
                              transport === value
                                ? "border-[#6ac045] bg-[#6ac045]/10 text-[#6ac045]"
                                : "border-gray-200 bg-gray-50 text-gray-500 hover:border-[#6ac045]/50"
                            }`}
                        >
                          <Icon size={18} />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <TextField
                      isRequired
                      name="price"
                      type="number"
                      defaultValue={ticket?.price}
                    >
                      <Label className={labelClass}>Price (per unit)</Label>
                      <div className="relative">
                        <span className={iconClass}>
                          <FaTag size={12} />
                        </span>
                        <Input className={inputClass} />
                      </div>
                      <FieldError className="text-red-400 text-xs mt-1" />
                    </TextField>

                    <TextField
                      isRequired
                      name="quantity"
                      type="number"
                      defaultValue={ticket?.quantity}
                    >
                      <Label className={labelClass}>Ticket Quantity</Label>
                      <div className="relative">
                        <span className={iconClass}>
                          <FaTicketAlt size={12} />
                        </span>
                        <Input className={inputClass} />
                      </div>
                      <FieldError className="text-red-400 text-xs mt-1" />
                    </TextField>
                  </div>

                  <TextField
                    isRequired
                    name="departureDate"
                    type="datetime-local"
                    defaultValue={toDatetimeLocal(ticket?.departureDate)}
                  >
                    <Label className={labelClass}>Departure Date & Time</Label>
                    <div className="relative">
                      <span className={iconClass}>
                        <BsCalendarDateFill size={13} />
                      </span>
                      <Input className={inputClass} />
                    </div>
                    <FieldError className="text-red-400 text-xs mt-1" />
                  </TextField>

                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>Perks</label>
                    <div className="grid grid-cols-4 gap-2">
                      {PERKS.map((perk) => (
                        <button
                          key={perk}
                          type="button"
                          onClick={() => togglePerk(perk)}
                          className={`py-2 px-2 rounded-xl border-2 text-xs font-medium transition-all duration-200
                            ${
                              selectedPerks.includes(perk)
                                ? "border-[#6ac045] bg-[#6ac045]/10 text-[#6ac045]"
                                : "border-gray-200 bg-gray-50 text-gray-500 hover:border-[#6ac045]/50"
                            }`}
                        >
                          {perk}
                        </button>
                      ))}
                    </div>
                  </div>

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
                            : preview || ticket?.image
                              ? "border-[#6ac045]/40 bg-gray-50"
                              : "border-gray-300 bg-gray-50 hover:border-[#6ac045]/60"
                        }`}
                    >
                      {preview || ticket?.image ? (
                        <div className="flex items-center gap-3 w-full">
                          <img
                            src={preview || ticket?.image}
                            alt="preview"
                            className="w-14 h-14 rounded-xl object-cover border-2 border-[#6ac045]/50 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 truncate">
                              {ticketFile?.name ?? "Current image"}
                            </p>
                            <p className="text-xs text-[#6ac045] mt-1">
                              Click to change
                            </p>
                          </div>
                          {preview && (
                            <button
                              type="button"
                              onClick={removeFile}
                              className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition flex-shrink-0"
                            >
                              <LuX size={14} />
                            </button>
                          )}
                        </div>
                      ) : (
                        <>
                          <div className="p-3 rounded-full bg-[#6ac045]/10 text-[#6ac045]">
                            <FiUploadCloud size={22} />
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-600">
                              <span className="text-[#6ac045] font-medium">
                                Click to upload
                              </span>{" "}
                              or drag & drop
                            </p>
                          </div>
                        </>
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
                  </div>
                </form>
              </Surface>
            </Modal.Body>

            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button
                type="submit"
                form="update-ticket-form"
                disabled={loading || fraud}
                className="bg-[#6ac045] hover:bg-[#5aa838] text-white border-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading
                  ? "Updating..."
                  : fraud
                    ? "You are fraud"
                    : "Save Changes"}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
