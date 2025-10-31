import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigateTo = useNavigate();

  const handleContactForm = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/v1/contact", {
        name,
        email,
        subject, // ✅ sent as its own field
        message: `Phone: ${phone}\n\n${message}`, // ✅ phone is included inside message body
      });

      toast.success("Thank you! Your message has been sent.");
      setLoading(false);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      navigateTo("/");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to send message."
      );
      setLoading(false);
    }
  };

  return (
    <section className="w-full ml-0 m-0 h-fit px-5 pt-20 lg:pl-[320px] flex flex-col min-h-screen py-4 justify-start">
      <div className="bg-white mx-auto w-full h-auto px-2 flex flex-col gap-4 items-center py-4 justify-center rounded-md">
        <form
          className="flex flex-col gap-5 w-full"
          onSubmit={handleContactForm}
        >
          <h3 className="text-[#0093af] text-xl font-semibold mb-2 min-[480px]:text-xl md:text-2xl lg:text-3xl">
            Contact Us
          </h3>

          <div className="flex flex-col gap-2">
            <label className="text-[16px] text-stone-500">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0093af]"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[16px] text-stone-500">Your Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0093af]"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[16px] text-stone-500">Your Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0093af]"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[16px] text-stone-500">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0093af]"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[16px] text-stone-500">Message</label>
            <textarea
              rows={7}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0093af]"
              required
            />
          </div>

          <button
            className="bg-[#0093af] mx-auto font-semibold hover:bg-[#b8381e] text-xl transition-all duration-300 py-2 px-4 rounded-md text-white my-4"
            type="submit"
          >
            {loading ? "Sending Message..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
