import React from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import Services from "../../components/Services/Services";
import Testimonial from "../../components/Testimonials/Testimonial";
import AboutUs from "../../components/AboutUs/AboutUs";
import WhyUs from "../../components/WhyUs/WhyUs";
import Faq from "../../components/Faq/Faq";
import Footer from "../../components/Footer/Footer";
import "./Home.css"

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
            <Footer/>
        </div>
    )
}

export default Home