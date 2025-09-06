// css file
import "../../../css/Home/Destination/Destination.css"
// package
import { useState,useEffect } from "react"
// component
import {Button} from "../add-on/Button.jsx"




function Destination(){
    let destinationArray = [
        {
            image:"",
            title:"Great Wall of China",
            location:"Beijing, China",
            score:4.8
        },
        {
            image:"",
            title:"Lake Powell",
            location:"U.S.A",
            score:4.8
        },
        {
            image:"",
            title:"Deep Creek Lake",
            location:"Maryland",
            score:4.8
        },
    ]
    let [positionCard,setPositionCard] = useState(2)

    let rightButton = () => {
        if(positionCard >= destinationArray.length){
        }else{
            setPositionCard(positionCard+1)
        }
    }
    let leftButton = () => {
        if(positionCard <= 1){
        }else{
            setPositionCard(positionCard-1)
        }
    }
    


    function destinationCard(item,index){

        return(
            <div className={`destination-card-${positionCard}-${index+1} destination-card`}>
                <h3>
                    {item.title}
                    <span>{item.location}</span>
                </h3>
                <div className="destination-score">
                    {item.score}
                    ★
                </div>
            </div>
        )
    }

    return (
        <div className="destination">
            <div className="destination-contain-1">
                <div className="destination-card-box">
                    {
                        destinationArray.map(destinationCard)
                    }   
                </div>
                <div className="destination-button-box">
                    <button id={`destination-lbtn-${positionCard}`} onClick={leftButton}>&larr;</button>
                    <button id={`destination-rbtn-${positionCard}`} onClick={rightButton} >&rarr;</button>
                </div>
            </div>
            <div className="destination-contain-2">
                <h1>
                    Most Popular Destination of Us!
                </h1>
                <p>
                    Credibly unleash economically sound e-business with bleeding-edge users. Uniquely simplify mission-critical benefits with cross-unit manufactured products. Energistically re-engineer 
                </p>
                <Button text="View All →" />
            </div>
        </div>
    ) 
}

export default Destination;