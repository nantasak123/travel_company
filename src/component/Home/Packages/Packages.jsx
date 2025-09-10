// css file 
import "../../../css/Home/Packages/Packages.css"
// image file 
import location from "../../../assets/Home/Packages/location.svg"
import star from "../../../assets/Home/Packages/star.svg"
// component
import {Button} from "../add-on/Button.jsx"

function scoreStar(score){
    return (
        [...Array(score)].map(() => {return <img src={star}/>})
    )
}

function packagesCard(item,index){

    return (
        <div className={`packages-card card-${index}`}>
            <div className="packages-card-image">
                <img src={item.image} alt="" />
                <span>${item.price}</span>
            </div>
            <div className="packages-detail">
                <div className="package-location">
                    <img src={location} alt="" />
                    <h4>
                        {item.location}
                        <p>{item.stay}</p>
                    </h4>
                </div>
                <div className="package-score">
                    <span>
                        {
                            scoreStar(item.score)
                        }
                    </span>
                </div>
            </div>
        </div>
    )
}


function Packages(){
    let packageArray = [
        {
            image:"",
            price:599,
            location:"Eiffel Tower",
            stay:"5d - 4n",
            score:5
        },
        {
            image:"",
            price:480,
            location:"Big Bear Lake",
            stay:"5d - 4n",
            score:3
        },
        {
            image:"",
            price:550,
            location:"Colorado Springs",
            stay:"5d - 4n",
            score:4
        }
    ]


    return (
        <div className="packages">
            <h1>Our Upcoming Tour Package</h1>
            <div className="packages-contain">
            {
                packageArray.map(packagesCard)
            }
            </div>
            <Button text="View All →" />
        </div>
    )
}

export default Packages;