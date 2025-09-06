// css file
import "../../../css/Home/Places/Places.css"
// image file 
import map from "../../../assets/Home/Places/map.svg"
import maxico from "../../../assets/Home/Places/maxico.svg"
import france from "../../../assets/Home/Places/france.svg"
import australia from "../../../assets/Home/Places/australia.svg"


function placesCountry(item,index){
    return(
        <div className={`places-country places-box-${index}`}>
            <img src={item.image} alt="" />
            <h3>{item.country}</h3>
            <p>{item.tour}</p>
        </div>
    )
}

function Places(){
    let placesArray = [
        {
            image:maxico,
            country:"Maxico",
            tour:"03 tour"
        },
        {
            image:france,
            country:"France",
            tour:"03 tour"
        },
        {
            image:australia,
            country:"Australia",
            tour:"03 tour"
        },
    ]

    return(
        <div className="places">
            <h1>World Top Visiting Place in 2021</h1>
            <div className="places-bg">
                <img src={map} alt="" />
                {
                    placesArray.map(placesCountry)
                }
            </div>
        </div>
    )
}

export default Places;