import React from "react"
import Banner from "./banner"
import Products from "./product"

    function Home({product}){
        return(
    <>

        <Banner/>
        <Products product={product}/>

    </>

        )
    }
    export default Home