import React from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import "./Home.css"
import Services from "../../components/Services/Services";
import Testimonial from "../../components/Testimonials/Testimonial";
import AboutUs from "../../components/AboutUs/AboutUs";
import WhyUs from "../../components/WhyUs/WhyUs";
import Faq from "../../components/Faq/Faq";

function Home(){
    return(
        <div className="home">
            <Header/>
            <Hero/>
            <WhyUs/>
            <Services/>
            <AboutUs/>
            <Testimonial/>
            <Faq/>
        </div>
    )
}

export default Home