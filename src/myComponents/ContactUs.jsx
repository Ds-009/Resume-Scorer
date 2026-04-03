import { useState } from "react";

const ContactUs = () => {
  const [option, setOption] = useState("email");

  return (
    <div className="mt-20 flex min-h-screen flex-col items-center justify-center overflow-auto bg-gray-100 p-6">
      <h1 className="mb-6 text-4xl font-bold text-black">Contact Us</h1>

      <div className="mb-6 flex space-x-4">
        <button
          className={`rounded-md px-4 py-2 font-semibold ${
            option === "email" ? "bg-blue-500 text-white" : "bg-gray-300 text-black"
          }`}
          onClick={() => setOption("email")}
        >
          Email Us
        </button>
        <button
          className={`rounded-md px-4 py-2 font-semibold ${
            option === "call" ? "bg-blue-500 text-white" : "bg-gray-300 text-black"
          }`}
          onClick={() => setOption("call")}
        >
          Request a Call
        </button>
      </div>

      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        {option === "email" ? (
          <form>
            <label className="mb-1 block font-semibold">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="mb-3 w-full rounded-md border p-2 text-black"
              required
            />

            <label className="mb-1 block font-semibold">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="mb-3 w-full rounded-md border p-2 text-black"
              required
            />

            <label className="mb-1 block font-semibold">Message</label>
            <textarea
              placeholder="Your Message"
              className="mb-3 h-32 w-full rounded-md border p-2 text-black"
              required
            />

            <button className="w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600">
              Send Email
            </button>
          </form>
        ) : (
          <form>
            <label className="mb-1 block font-semibold">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="mb-3 w-full rounded-md border p-2 text-black"
              required
            />

            <label className="mb-1 block font-semibold">Phone Number</label>
            <input
              type="tel"
              placeholder="Your Phone Number"
              className="mb-3 w-full rounded-md border p-2 text-black"
              required
            />

            <label className="mb-1 block font-semibold">Preferred Call Time</label>
            <input type="time" className="mb-3 w-full rounded-md border p-2 text-black" required />

            <button className="w-full rounded-md bg-green-500 py-2 text-black hover:bg-green-600">
              Request a Call
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactUs;
