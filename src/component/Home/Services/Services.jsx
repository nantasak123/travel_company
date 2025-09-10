// package
import { Link } from "react-router-dom";
// image file
import family from "../../../assets/Home/Services/family.svg"
import scuba from "../../../assets/Home/Services/scuba.svg"
import hunting from "../../../assets/Home/Services/hunting.svg"
import bike from "../../../assets/Home/Services/bike.svg"
// css file
import "../../../css/Home/Services/Services.css"

function servicesCard(item,index){
    return(
        <div className={`services-card services-index-${index}`}>
            <img src={item.image} alt="" />
            <h3>{item.title}</h3>
            <p>{item.properties} properties</p>
        </div>
    )
}

function Services(){
    let servicesArray = [
        {
            image:family,
            title:"Family Vacations",
            properties:155
        },
        {
            image:scuba,
            title:"Scuba Diving",
            properties:143
        },
        {
            image:hunting,
            title:"Hunting Trip",
            properties:122
        },
        {
            image:bike,
            title:"Mountain Bike",
            properties:185
        },
    ]

    return (
        <div className="services">
            <div className="services-title">
                <h2>
                    Start Your Vacation with Lost of Services!
                </h2>
                <Link className="services-link">
                    View All<span>Services</span> →
                </Link>
            </div>
            <div className="services-contain">
                {
                    servicesArray.map(servicesCard)
                }
            </div>
        </div>
    )
}

export default Services;