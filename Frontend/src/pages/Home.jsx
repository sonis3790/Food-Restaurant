import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Category";
import Menus from "../components/Menus";
import NewsLetter from "../components/NewsLetter";
import Testimonials from "../components/Testmonial";

const Home = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <Menus />
      <NewsLetter />
      <Testimonials />
    </div>
  );
};

export default Home;
