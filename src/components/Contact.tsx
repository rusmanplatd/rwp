import React from "react";

const Contact: React.FC = () => (
  <section id="contact" className="py-20 bg-white text-gray-900 px-4">
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-blue-900">Contact</h2>
      <form className="space-y-6 bg-gray-50 p-6 rounded-xl shadow border border-blue-100">
        <div>
          <label className="block mb-2 font-semibold" htmlFor="name">
            Name
          </label>
          <input
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            required
          />
        </div>
        <div>
          <label className="block mb-2 font-semibold" htmlFor="email">
            Email
          </label>
          <input
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="block mb-2 font-semibold" htmlFor="message">
            Message
          </label>
          <textarea
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            id="message"
            name="message"
            rows={4}
            placeholder="Your message..."
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-teal-500 hover:bg-teal-400 text-white font-bold py-3 px-6 rounded transition"
          disabled
        >
          Send Message
        </button>
      </form>
      <div className="mt-8 text-center text-gray-700">
        <p>
          Or email me at{" "}
          <a
            href="mailto:your.email@example.com"
            className="text-teal-600 hover:underline"
          >
            your.email@example.com
          </a>
        </p>
      </div>
    </div>
  </section>
);

export default Contact;
