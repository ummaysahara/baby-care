import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import ProductReviews from "./Pages/product-reviews"; // এই পেজগুলো আপনার বানানো নাম অনুযায়ী ইমপোর্ট করুন
import BabyNames from "./Pages/baby-names";
import PregnancyGuide from "./Pages/pregnancy-guide";
import BabyGrowth from "./Pages/baby-growth";
import PostDetails from "./Pages/PostDetails.jsx";
import Blog from "./Pages/Blog.jsx";
import About from "./Pages/About.jsx";
import ContactPage from "./Pages/ContactPage.jsx";


function App() {
  return (
    <Router>
      <Routes>
        {/* প্রধান হোম পেজ */}
        <Route path="/" element={<Home />} />

        {/* আলাদা আলাদা ইনফরমেশন পেজ */}
        <Route path="/product-reviews" element={<ProductReviews />} />
        <Route path="/baby-names" element={<BabyNames />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/pregnancy-guide" element={<PregnancyGuide />} />
        <Route path="/contactPage" element={<ContactPage />} />
        <Route path="/baby-growth" element={<BabyGrowth />} />
        <Route path="/post/:id" element={<PostDetails />} />
      </Routes>
    </Router>
  );
}

export default App;