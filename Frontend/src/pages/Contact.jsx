// import React from "react";

// const Contact = () => {
//   return (
//     <section className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-16 px-6">
      
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-4xl font-bold text-gray-800">
//           Contact Us 🍽️
//         </h2>
//         <p className="text-gray-500 mt-2">
//           We'd love to hear from you!
//         </p>
//       </div>

//       <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
        
//         {/* Left Side Image */}
//         <div className="relative group">
//           <img
//             src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
//             alt="restaurant"
//             className="rounded-3xl shadow-xl object-cover w-full h-[400px] 
//             transition-transform duration-500 group-hover:scale-105"
//           />

//           {/* Overlay */}
//           <div className="absolute inset-0 bg-black/30 rounded-3xl flex items-center justify-center">
//             <h3 className="text-white text-2xl font-semibold">
//               Visit Our Restaurant
//             </h3>
//           </div>
//         </div>

//         {/* Right Side Form */}
//         <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-lg">
          
//           <form className="space-y-5">
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
//             />

//             <input
//               type="email"
//               placeholder="Your Email"
//               className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
//             />

//             <textarea
//               rows="4"
//               placeholder="Your Message"
//               className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
//             ></textarea>

//             <button
//               type="submit"
//               className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl 
//               font-semibold hover:scale-105 transition-transform duration-300 shadow-md"
//             >
//               Send Message 🚀
//             </button>
//           </form>

//           {/* Contact Info */}
//           <div className="mt-8 text-gray-600 space-y-2">
//             <p>📍 Delhi, India</p>
//             <p>📞 +91 98765 43210</p>
//             <p>📧 contact@restaurant.com</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      return toast.error("All fields are required");
    }

    try {
      setLoading(true);
      const { data } = await axios.post(
        "/contact/send",
        form
      );

      toast.success(data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error)
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-16 px-6">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">
          Contact Us 🍽️
        </h2>
        <p className="text-gray-500 mt-2">
          We'd love to hear from you!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto items-center">

        {/* Image */}
        <div className="relative group">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
            className="rounded-3xl h-[400px] w-full object-cover shadow-xl 
            group-hover:scale-105 transition duration-500"
          />
        </div>

        {/* Form */}
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-orange-400"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-orange-400"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-orange-400"
            />

            <button
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl 
              font-semibold hover:scale-105 transition duration-300"
            >
              {loading ? "Sending..." : "Send Message 🚀"}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 text-gray-600 space-y-2">
            <p>📍 Delhi, India</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 contact@restaurant.com</p>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-16 max-w-6xl mx-auto">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-[350px] rounded-3xl border"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;