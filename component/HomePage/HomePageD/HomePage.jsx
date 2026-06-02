import React from "react";
import HeroSection from "./HeroSection";
import ProductEcosystem from "./ProductEcosystem"
function HomePage(){
    return(
        <>
       
           <div
    className="bg-surface-2 header-top "
      >
        <HeroSection/>
        <ProductEcosystem/>
     </div>
        </>
    )
}
export default HomePage;