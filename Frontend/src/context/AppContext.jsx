import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export const AppContext = createContext();

import axios from "axios";
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
axios.defaults.withCredentials = true;

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [categories, setCategories] = useState([]);
  const [menus, setMenus] = useState([]);
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get("/cart/find");
      console.log("data", data);
      if (data.success) {
        setCart(data.cart);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (cart?.items) {
      const total = cart.items.reduce(
        (sum, item) => sum + item.menuItem.price * item.quantity,
        0,
      );
      setTotalPrice(total);
    }
  }, [cart]);
  const cartCount = cart?.items?.reduce(
    (acc, item) => acc + item.quantity,
    0 || 0,
  ); // add to cart function

  const addToCart = async (menuItemId) => {
    try {
      const { data } = await axios.post("/cart/add", {
        menuItemId,
        quantity: 1,
      });
      if (data.success) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Add to Cart error", error);
      toast.error("Something went wrong");
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("/category/find");
      // console.log("data", data);
      if (data.success) {
        setCategories(data.categories);
      } else {
        console.log("Failed to fetch all Categories");
      }
    } catch (error) {
      console.log("Error Fetching Categories", error);
    }
  };

  const fetchMenus = async () => {
    try {
      const { data } = await axios.get("/menu/find");
      // console.log("data", data);
      if (data.success) {
        setMenus(data.menuItems);
      } else {
        console.log("Failed to fetch all Categories");
      }
    } catch (error) {
      console.log("Error Fetching Categories", error);
    }
  };
  // const isAuth = async () => {
  //   try {
  //     const { data } = await axios.get("/api/is-auth");
  //     if (data.success) {
  //       setUser(data.user);
  //     } else {
  //       setUser(null);
  //     }
  //   } catch (error) {
  //     setUser(null);
  //     console.log(error);
  //   } finally {
  //     setAuthLoading(false);
  //   }
  // };

  const isAuth = async () => {
    try {
      const { data } = await axios.get("/api/is-auth", {
        withCredentials: true,
      });

      if (data.success) {
        setUser(data.user);
        if (data.user.role === "admin") {
          setAdmin(true);
        } else {
          setAdmin(false);
        }
      } else {
        setUser(null);
        setAdmin(false);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        setAdmin(false);
      } else {
        console.log(error);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    isAuth();
    fetchCategories();
    fetchMenus();
    fetchCart();
  }, []);

  const value = {
    navigate,
    loading,
    setLoading,
    user,
    setUser,
    axios,
    authLoading,
    admin,
    setAdmin,
    categories,
    fetchCategories,
    menus,
    fetchMenus,
    addToCart,
    cartCount,
    totalPrice,
    cart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
