import React from "react";

const testimonials = [
  {
    name: "Riya Kapoor",
    review:
      "The food was absolutely delicious! Loved the ambiance and quick service. Highly recommended!",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    name: "Aman Verma",
    review:
      "Best restaurant experience in town. The pizza and pasta were top-notch!",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    name: "Neha Sharma",
    review: "Amazing taste and presentation. The desserts were my favorite 😍",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: "⭐⭐⭐⭐⭐",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-gray-800">
          What Our Customers Say 🍽️
        </h2>
        <p className="text-gray-500 mt-2">Real taste. Real reviews.</p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 px-6">
        {testimonials.map((t, index) => (
          <div key={index} className="group perspective">
            <div
              className="relative bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-lg 
              transition-all duration-500 transform group-hover:scale-105 group-hover:shadow-2xl"
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = -(y - centerY) / 12;
                const rotateY = (x - centerX) / 12;

                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "rotateX(0deg) rotateY(0deg) scale(1)";
              }}
            >
              {/* Gradient Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-400 to-red-500 opacity-0 group-hover:opacity-10 blur-xl transition duration-500"></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Rating */}
                <div className="mb-3 text-yellow-500 text-lg">{t.rating}</div>

                {/* Review */}
                <p className="text-gray-600 mb-6 italic">“{t.review}”</p>

                {/* User */}
                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{t.name}</h4>
                    <span className="text-sm text-gray-500">Food Lover</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
