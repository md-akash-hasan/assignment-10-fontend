import Title from "@/components/dashbordcontent/Title";
import React from "react";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Title
        title="Contact Us"
        description="Have questions about ticket booking? Get in touch with our support team."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
        {/* Contact Info */}
        <div className="bg-base-100 border border-base-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-[#6ac045]">
            Get In Touch
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-[#6ac045]">
                <FaEnvelope size={20} />
              </div>

              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-base-content/70">mdfaruk102210@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-[#6ac045]">
                <FaPhoneAlt size={20} />
              </div>

              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-base-content/70">+880 1742-212690</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-[#6ac045]">
                <FaFacebookF size={20} />
              </div>

              <div>
                <h4 className="font-semibold">Facebook</h4>
                <a
                  href="https://www.facebook.com/mdakahhasanpartho"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#6ac045] hover:underline"
                >
                  TravelHub Official Page
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-[#6ac045]">
                <FaMapMarkerAlt size={20} />
              </div>

              <div>
                <h4 className="font-semibold">Address</h4>
                <p className="text-base-content/70">
                  Sagordighi,Ghatail, Tangail, Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-base-100 border border-base-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-[#6ac045]">
            Send Message
          </h2>

          <form className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text">Your Name</span>
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Email Address</span>
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Subject</span>
              </label>

              <input
                type="text"
                placeholder="Message subject"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Message</span>
              </label>

              <textarea
                rows={5}
                placeholder="Write your message..."
                className="textarea textarea-bordered w-full"
              ></textarea>
            </div>

            <button className="btn bg-[#6ac045] w-full">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
