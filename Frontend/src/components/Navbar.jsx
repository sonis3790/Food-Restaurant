import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";
import {
  Calendar,
  LogOut,
  Package,
  ShoppingCart,
  UserCircle,
} from "lucide-react";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { navigate, user, setUser, axios, authLoading, cartCount } =
    useContext(AppContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const logoutUser = async () => {
    try {
      const { data } = await axios.post("/api/logout");
      if (data.success) {
        setUser(null);

        toast.success(data.message);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (authLoading) {
    return (
      <nav className="bg-cyan-50 shadow-md py-3 text-center">
        <p>Loading...</p>
      </nav>
    );
  }
  return (
    <nav className="bg-cyan-50 shadow-md sticky top-0 z-50 py-3">
      <div className="max-w-7xl max-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* left logo */}
          <div className=" flex items-center ">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              <img src="/logo.png" alt="" className="w-32" />
            </Link>
          </div>
          {/* center menu items */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-700 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="text-gray-700 hover:text-blue-700 transition-colors font-medium"
            >
              Menus
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-blue-700 transition-colors font-medium"
            >
              Contact
            </Link>
          </div>
          {/* right cart icon & profile */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/cart")}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ShoppingCart size={22} className="text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xl rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {cartCount}
              </span>
            </button>
            {/* login profile desktop  */}
            <div className="hidden md:block">
              {user ? (
                <div className="relative">
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    onMouseEnter={() => setIsProfileOpen(true)}
                    onMouseLeave={() => setIsProfileOpen(true)}
                  >
                    <UserCircle size={30} className="text-gray-700" />
                  </button>

                  {isProfileOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100"
                      onMouseEnter={() => setIsProfileOpen(true)}
                      onMouseLeave={() => setIsProfileOpen(false)}
                    >
                      <Link
                        to="/my-bookings"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-500 transition-colors"
                      >
                        <Calendar size={18} className="mr-3" />
                        My-bookings
                      </Link>
                      <Link
                        to="/my-orders"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-500 transition-colors"
                      >
                        <Package size={18} className="mr-3" />
                        My-orders
                      </Link>

                      <button
                        onClick={logoutUser}
                        className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={18} className="mr-3" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium cursor-pointer"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>

        {/* mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border border-gray-200">
            <div className="flex flex-col space-y-3 ">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-700 transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                to="/menu"
                className="text-gray-700 hover:text-blue-700 transition-colors font-medium"
              >
                Menus
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-blue-700 transition-colors font-medium"
              >
                Contact
              </Link>
              {user ? (
                <div className="relative">
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    onMouseEnter={() => setIsProfileOpen(true)}
                    onMouseLeave={() => setIsProfileOpen(false)}
                  >
                    <UserCircle size={30} className="text-gray-700" />
                  </button>

                  {isProfileOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100"
                      onMouseEnter={() => setIsProfileOpen(true)}
                      onMouseLeave={() => setIsProfileOpen(false)}
                    >
                      <Link
                        to="/my-bookings"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-500 transition-colors"
                      >
                        <Calendar size={18} className="mr-3" />
                        My-bookings
                      </Link>
                      <Link
                        to="/my-orders"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-500 transition-colors"
                      >
                        <Package size={18} className="mr-3" />
                        My-orders
                      </Link>

                      <button
                        onClick={logoutUser}
                        className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={18} className="mr-3" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium cursor-pointer"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
