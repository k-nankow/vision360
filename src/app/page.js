"use client";
import FAQ from "./components/FAQ";
import { useState } from "react";

export default function Home() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "Real Estate",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setStatus("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        project: "Real Estate",
        message: "",
      });
    } else {
      setStatus("Something went wrong.");
    }
  };

  return (
    <main className="pt-24">

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Immersive <span className="text-blue-500">360° Virtual Tours</span>
          <br /> That Sell Spaces
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl">
          We help real estate, hotels and commercial spaces increase
          conversions with premium interactive 360° experiences.
        </p>

        <div className="mt-10 flex gap-6">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-2xl text-lg transition">
            View Portfolio
          </button>

          <button className="border border-gray-500 hover:border-white px-8 py-3 rounded-2xl text-lg transition">
            Book a Meeting
          </button>
        </div>

      </section>

      {/* INDUSTRIES SECTION */}
      <section className="px-6 py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Industries We Serve
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {/* Real Estate */}
            <div className="bg-[#1A1A1A] p-8 rounded-3xl hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-blue-500">
                Real Estate
              </h3>
              <p className="text-gray-400">
                Help buyers explore properties remotely and close deals faster
                with immersive 360° virtual tours.
              </p>
            </div>

            {/* Hotels */}
            <div className="bg-[#1A1A1A] p-8 rounded-3xl hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-blue-500">
                Hotels & Airbnb
              </h3>
              <p className="text-gray-400">
                Increase direct bookings by allowing guests to experience
                your rooms before arrival.
              </p>
            </div>

            {/* Commercial */}
            <div className="bg-[#1A1A1A] p-8 rounded-3xl hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-blue-500">
                Commercial Spaces
              </h3>
              <p className="text-gray-400">
                Showcase retail stores, offices and business locations
                with interactive digital walkthroughs.
              </p>
            </div>

          </div>
        </div>

        {/* PORTFOLIO PREVIEW */}
        <section className="px-6 py-24">
          <div className="max-w-7xl mx-auto text-center">

            <h2 className="text-4xl md:text-5xl font-bold mb-16">
              Featured Projects
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              {/* Project 1 */}
              <div className="group relative overflow-hidden rounded-3xl">
                <div className="h-72 bg-gradient-to-br from-gray-800 to-gray-900"></div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <button className="bg-blue-600 px-6 py-3 rounded-xl">
                    View Tour
                  </button>
                </div>
              </div>

              {/* Project 2 */}
              <div className="group relative overflow-hidden rounded-3xl">
                <div className="h-72 bg-gradient-to-br from-gray-800 to-gray-900"></div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <button className="bg-blue-600 px-6 py-3 rounded-xl">
                    View Tour
                  </button>
                </div>
              </div>

              {/* Project 3 */}
              <div className="group relative overflow-hidden rounded-3xl">
                <div className="h-72 bg-gradient-to-br from-gray-800 to-gray-900"></div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <button className="bg-blue-600 px-6 py-3 rounded-xl">
                    View Tour
                  </button>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section className="px-6 py-24 bg-[#111111]">
          <div className="max-w-6xl mx-auto text-center">

            <h2 className="text-4xl md:text-5xl font-bold mb-16">
              What Our Clients Say
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              {/* Review 1 */}
              <div className="bg-[#1A1A1A] p-8 rounded-3xl">
                <p className="text-gray-400 mb-6">
                  "Vision360 helped us sell properties faster. Buyers were
                  impressed by the immersive experience."
                </p>
                <div className="text-blue-500 mb-2">★★★★★</div>
                <h4 className="font-semibold">Ivan Petrov</h4>
                <span className="text-sm text-gray-500">Real Estate Agency</span>
              </div>

              {/* Review 2 */}
              <div className="bg-[#1A1A1A] p-8 rounded-3xl">
                <p className="text-gray-400 mb-6">
                  "Our hotel bookings increased after adding the 360° tours.
                  Highly professional service."
                </p>
                <div className="text-blue-500 mb-2">★★★★★</div>
                <h4 className="font-semibold">Maria Georgieva</h4>
                <span className="text-sm text-gray-500">Hotel Manager</span>
              </div>

              {/* Review 3 */}
              <div className="bg-[#1A1A1A] p-8 rounded-3xl">
                <p className="text-gray-400 mb-6">
                  "The commercial tour presentation impressed our investors.
                  Great attention to detail."
                </p>
                <div className="text-blue-500 mb-2">★★★★★</div>
                <h4 className="font-semibold">Georgi Ivanov</h4>
                <span className="text-sm text-gray-500">Retail Business Owner</span>
              </div>

            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="px-6 py-24">
          <div className="max-w-7xl mx-auto text-center">

            <h2 className="text-4xl md:text-5xl font-bold mb-16">
              Pricing Plans
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

              {/* Real Estate Plan */}
              <div className="bg-[#1A1A1A] p-10 rounded-3xl border border-gray-800">
                <h3 className="text-2xl font-semibold mb-4 text-blue-500">
                  Real Estate Starter
                </h3>
                <p className="text-4xl font-bold mb-6">
                  €199
                </p>
                <ul className="text-gray-400 space-y-3 mb-8">
                  <li>✔ Up to 120 sqm</li>
                  <li>✔ 360° Virtual Tour</li>
                  <li>✔ 3 Months Hosting</li>
                  <li>✔ Basic Editing</li>
                </ul>
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl w-full transition">
                  Get Started
                </button>
              </div>

              {/* Hotel Plan */}
              <div className="bg-[#1A1A1A] p-10 rounded-3xl border-2 border-blue-600 scale-105">
                <h3 className="text-2xl font-semibold mb-4 text-blue-500">
                  Hotel Pro
                </h3>
                <p className="text-4xl font-bold mb-6">
                  €499
                </p>
                <ul className="text-gray-400 space-y-3 mb-8">
                  <li>✔ Up to 10 Rooms</li>
                  <li>✔ 360° + Info Markers</li>
                  <li>✔ 12 Months Hosting</li>
                  <li>✔ SEO Optimization</li>
                </ul>
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl w-full transition">
                  Choose Plan
                </button>
              </div>

              {/* Business Plan */}
              <div className="bg-[#1A1A1A] p-10 rounded-3xl border border-gray-800">
                <h3 className="text-2xl font-semibold mb-4 text-blue-500">
                  Business Premium
                </h3>
                <p className="text-4xl font-bold mb-6">
                  Custom
                </p>
                <ul className="text-gray-400 space-y-3 mb-8">
                  <li>✔ Unlimited Spaces</li>
                  <li>✔ Drone Integration</li>
                  <li>✔ Google Maps Upload</li>
                  <li>✔ Ads-Ready Export</li>
                </ul>
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl w-full transition">
                  Contact Us
                </button>
              </div>

            </div>
          </div>
        </section>

      </section>

      <FAQ />

      {/* CONTACT SECTION */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            Book a Consultation
          </h2>

          <p className="text-gray-400 mb-12">
            Tell us about your property or business and we’ll get back to you within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 text-left">

            <div>
              <label className="block mb-2 text-sm text-gray-400">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-[#1A1A1A] border border-gray-800 focus:outline-none focus:border-blue-500"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-[#1A1A1A] border border-gray-800 focus:outline-none focus:border-blue-500"
                placeholder="john@email.com"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">Project Type</label>
              <select
                name="project"
                value={formData.project}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-[#1A1A1A] border border-gray-800 focus:outline-none focus:border-blue-500"
              >
                <option>Real Estate</option>
                <option>Hotel</option>
                <option>Commercial</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">Message</label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-[#1A1A1A] border border-gray-800 focus:outline-none focus:border-blue-500"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl text-lg transition"
            >
              Send Request
            </button>

            {status && (
              <p className="mt-4 text-center text-blue-500">
                {status}
              </p>
            )}

          </form>

        </div>
      </section>

    </main>
  );
}