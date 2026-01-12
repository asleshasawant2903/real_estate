import React, { useState } from "react";

const Contact = () => {
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true); // Change button text to "Sending..."

    setTimeout(() => {
      alert("✅ Message sent successfully!");
      setIsSending(false); // Change it back to "Send Message"
    }, 1000); // Simulate sending delay (1 second)
  };

  return (
    <div
      id="Contact"
      className="flex flex-col items-center justify-center container mx-auto px-6 py-14 w-full overflow-hidden"
    >
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        CONTACT{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          WITH US
        </span>
      </h1>
      <p className="text-gray-500 max-w-xl text-center mb-8">
        Passionate About Properties, Dedication to Your Vision
      </p>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto text-gray-600 pt-8 w-full"
      >
        <div className="flex flex-wrap -mx-2">
          {/* Name Input */}
          <div className="w-full md:w-1/2 px-2 mb-6 md:mb-0">
            <label className="block text-left mb-2 font-medium">Your Name</label>
            <input
              type="text"
              name="Name"
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email Input */}
          <div className="w-full md:w-1/2 px-2">
            <label className="block text-left mb-2 font-medium">Email</label>
            <input
              type="email"
              name="Email"
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 rounded py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* Message Textarea */}
        <div className="my-6">
          <label className="block text-left mb-2 font-medium">Message</label>
          <textarea
            name="Message"
            placeholder="Message"
            required
            className="w-full border border-gray-300 rounded py-3 px-4 h-48 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            disabled={isSending}
            className={`${
              isSending
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white py-3 px-8 rounded-lg transition duration-300`}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
