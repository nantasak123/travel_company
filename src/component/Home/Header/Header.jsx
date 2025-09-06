// css file
import "../../../css/Home/Header/Header.css"
// package
import { useState } from "react";
// image file
import mars from "../../../assets/Home/Header/mars.svg"
// component 
import NavBar from "./NavBar.jsx";
import { SearchBox } from "./SearchBox.jsx";

function MountainBox(){
    let imageArray = [null,null,null,null]

    return (
        <div className="header-mountain">
            <img src="" alt="" />
            <h4>Mountain Scot</h4>
            <div className="header-mountain-image">
                {
                    imageArray.map((item,index) => {return <img src={item} className={`mountain-image-${index}`}/>})
                }
            </div>
        </div>
    )
}


function Header(){
    return(
        <header>
            <NavBar/>
            <div className="header-container">
                <div className="header-container-1">
                    <h1>
                        Fuel Mind by Travel
                    </h1>
                    <p>
                        Enthusiastically extend extensive customer service before best breed convergence completely.
                    </p>
                </div>
                <div className="header-container-2">
                    <div className="header-mars-bg">
                        <img src={mars} alt="" />
                        <MountainBox/>
                    </div>
                </div>
            </div>
            <SearchBox/>
        </header>
    )
}

export default Header;