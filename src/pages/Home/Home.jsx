import React from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import "./Home.css"
import Services from "../../components/Services/Services";
import Testimonial from "../../components/Testimonials/Testimonial";
import AboutUs from "../../components/AboutUs/AboutUs";

function Home(){
    return(
        <div className="home">
            <Header/>
            <Hero/>
            <Services/>
            <Testimonial/>
            <AboutUs/>
        </div>
    )
}

export default Home