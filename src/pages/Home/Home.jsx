import React from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import "./Home.css"
import Services from "../../components/Services/Services";
// import Testimonial from "../../components/Testimonials/Testimonial";

function Home(){
    return(
        <div className="home">
            <Header/>
            <Hero/>
            <Services/>
            {/* <Testimonial/> */}
        </div>
    )
}

export default Home