import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Categories = () => {
  const { navigate, categories } = useContext(AppContext);

  if (!categories || categories.length === 0) {
    return (
      <section className="py-16 text-center">
        <p className="text-gray-500">Loading categories...</p>
      </section>
    );
  }

  return (
    <section className="py-16 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Explore Our <span className="text-yellow-500">Categories</span>
        </h2>

        <p className="text-gray-600 mb-10">
          Discover delicious dishes from our carefully curated categories
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {categories.map((cat) => (
            <div
              key={cat._id}
              onClick={() => navigate(`/category/${cat._id}`)}
              className="cursor-pointer group"
            >
              <div className="relative">
                <div className="w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full overflow-hidden shadow-lg border-4 border-white group-hover:border-yellow-400 transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="absolute inset-0 w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold text-gray-800 group-hover:text-yellow-500 transition-colors duration-300">
                  {cat.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
