import React from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import "./Home.css"
import Services from "../../components/Services/Services";

function Home(){
    return(
        <div className="home">
            <Header/>
            <Hero/>
            <Services/>
        </div>
    )
}

export default Home