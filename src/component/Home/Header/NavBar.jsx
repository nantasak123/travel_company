// package
import { Link } from "react-router-dom";
// css file
import "../../../css/Home/Header/NavBar.css"
// image file
import logo from "../../../assets/Home/Header/logo.svg"
// component 
import { Button } from "../add-on/Button.jsx"

function NavBar(){
    return(
        <div className="nav-bar">
            <img src={logo} alt="" />
            <div className="nav-bar-list">
                <Link className="nav-menu nav-page">Home <hr /></Link>
                <Link className="nav-menu">About</Link>
                <Link className="nav-menu">Blog</Link>
                <Link className="nav-menu">Tour Package</Link>
            </div>
            <Button text="Contact Us" />
        </div>
    )
}

export default NavBar;