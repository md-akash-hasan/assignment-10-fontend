"use client";

import { useState, useRef } from "react";
import {
  Button,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";
import { FiUploadCloud } from "react-icons/fi";
import { LuX } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/components/uploadImage";
import { toast } from "react-toastify";

export function EditProfileModal({ user }) {
  const modalState = useOverlayState({ defaultOpen: false });
  const [profileFile, setProfileFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (file) => {
    if (!file.type.startsWith("image/")) return;
    setProfileFile(file);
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
    setProfileFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    setLoading(true);
    try {
      let imageUrl = user?.profileImage;
      if (profileFile) {
        imageUrl = await uploadImage(profileFile);
      }

      console.log(imageUrl);
      await authClient.updateUser({
        name,
        profileImage: imageUrl,
      });
      toast.success("Profile updated successfully!");
      modalState.close();
    } catch (err) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal state={modalState}>
      <Button className="btn btn-outline btn-sm w-full mt-4 rounded-xl">
        Edit Profile
      </Button>

      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading>Edit Profile</Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-base-content/50">
                Update your name and profile picture.
              </p>
            </Modal.Header>

            <Modal.Body className="p-6">
              <Surface variant="default">
                <form
                  id="edit-profile-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <TextField
                    isRequired
                    name="name"
                    type="text"
                    defaultValue={user?.name}
                    className="w-full "
                    variant="secondary"
                  >
                    <Label className="text-sm font-semibold mb-1 block text-base-content">
                      Full Name
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40">
                        <FaUser size={13} />
                      </span>
                      <Input
                        placeholder="John Doe"
                        className="w-full bg-base-200 text-base-content placeholder-base-content/30 border border-base-300 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-[#6ac045] transition"
                      />
                    </div>
                  </TextField>

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-base-content">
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
                      className={`relative flex items-center justify-center gap-2 rounded-xl border-2 border-dashed py-5 px-4 cursor-pointer transition-all duration-200
                        ${
                          dragOver
                            ? "border-[#6ac045] bg-[#6ac045]/10"
                            : preview
                              ? "border-[#6ac045]/40 bg-base-200"
                              : "border-base-300 bg-base-200 hover:border-[#6ac045]/60"
                        }`}
                    >
                      {preview || user?.profileImage ? (
                        <div className="flex items-center gap-3 w-full">
                          <img
                            src={preview || user?.profileImage}
                            alt="preview"
                            className="w-14 h-14 rounded-xl object-cover border-2 border-[#6ac045]/50 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-base-content truncate">
                              {profileFile?.name ?? "Current photo"}
                            </p>
                            {profileFile && (
                              <p className="text-xs text-base-content/40 mt-0.5">
                                {(profileFile.size / 1024).toFixed(1)} KB
                              </p>
                            )}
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
                            <p className="text-sm text-base-content">
                              <span className="text-[#6ac045] font-medium">
                                Click to upload
                              </span>{" "}
                              or drag & drop
                            </p>
                            <p className="text-xs text-base-content/40 mt-1">
                              PNG, JPG, WEBP up to 5MB
                            </p>
                          </div>
                        </>
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileChange(file);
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
                form="edit-profile-form"
                disabled={loading}
                className="bg-[#6ac045] hover:bg-[#5aa838] text-white border-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
