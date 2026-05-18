import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

import FeaturedPosts from "../components/FeaturedPosts";
import Footer from "../components/Footer";
import InfoSection from "../components/infoSection";
import ParentingTips from "../components/ParentingTips";
import QuickCareSections from "../components/QuickCareSections";
import VaccinationGuide from "../components/VaccinationGuide";

const Home = () => (
    <div style={{ width: "100%" }}>
        <Navbar />
        <Hero />
        <InfoSection />
        <QuickCareSections />
        <FeaturedPosts />
        <ParentingTips />
        <VaccinationGuide />
        <Footer />
    </div>
);

export default Home;
