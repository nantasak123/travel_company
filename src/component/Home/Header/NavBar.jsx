// package
import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
// css file
import "../../../css/Home/Header/NavBar.css"
// image file
import logo from "../../../assets/Home/Header/logo.svg"
import navBtn from "../../../assets/Home/Header/nav-button.svg"
// component 
import { Button } from "../add-on/Button.jsx"

function NavBar(){
    let [screenWidth,setScreenWidth] = useState(document.documentElement.clientWidth)
    let [openMenu,setOpenMenu] = useState(false)

    useEffect(() => {
        
        const handleWidthScreen = () => {
            setScreenWidth(document.documentElement.clientWidth);
        };

        window.addEventListener('resize', handleWidthScreen);

        // ตั้งค่าเริ่มต้นตอน mount
        handleWidthScreen();

    }, []);


    let menuStatus = () => {
        if(screenWidth < 450){
            return "open"
        }else{
            return "close"
        }
    }
    let handleMenuStatus = (status) => {
        if(status == true){
            return "open"
        }else{
            return "close"
        }
    }

    return(
        <div className="nav-bar">
            <img src={logo} alt="" />
            <div className={`nav-bar-list nav-menu-${handleMenuStatus(openMenu)}`}>
                <Link className="nav-menu nav-page">Home <hr /></Link>
                <Link className="nav-menu">About</Link>
                <Link className="nav-menu">Blog</Link>
                <Link className="nav-menu">Tour Package</Link>
            </div>
            <Button text="Contact Us" />
            <button className={`mobile-${menuStatus()}`} onClick={() => setOpenMenu(!openMenu)}>
                <img src={navBtn} alt="" />
            </button>
        </div>
    )
} 

export default NavBar;