// image file
import logo from "../../../assets/Home/Header/logo.svg"
import google from "../../../assets/Home/Footer/google.svg"
import twitter from "../../../assets/Home/Footer/twitter.svg"
import ig from "../../../assets/Home/Footer/ig.svg"
import linkIn from "../../../assets/Home/Footer/linkIn.svg"
import footerBg from "../../../assets/Home/Footer/bg.jpg"
// css file 
import "../../../css/Home/Footer/Footer.css"
// package
import { Link } from "react-router-dom"
// component 
import {Button} from "../add-on/Button.jsx"

function Footer(){
    let mediaArray = [google,twitter,ig,linkIn]

    return(
        <footer>
                <h2>
                    Subscribe for every Tour News & Tips 
                </h2>
                <form action="" className="footer-email">
                    <input type="email" placeholder="Enter Your Email" />
                    <Button text="Subscribe →" />
                </form>
                <img src={logo} alt="" className="footer-logo"/>
                <div className="footer-copyright">
                    <p>
                        Copyright©Tripp.All right reserved
                    </p>
                    <div className="footer-copyright-social">
                        {
                            mediaArray.map((item) => {return (
                                <a href="">
                                    <img src={item} alt="" />
                                </a>
                            )})
                        }
                    </div>
                </div>
        </footer>
    )
}

export default Footer;