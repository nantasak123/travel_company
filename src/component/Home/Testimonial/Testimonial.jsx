// image
import planet from "../../../assets/Home/testimonial/planet.svg"
// package
import { useState } from "react";
// css file 
import "../../../css/Home/Testimonial/Testimonial.css"

function Testimonial(){
    let [arrayPosition,setArrayPosition] = useState(0)
    let feedBackArray = [
        "“I’ve  Went ot America from Tripp Play  about 1 years ago. Tripp make the prototyping process so easy and faster. I feel this is the best apps for Prototyping use”",

        "Ask any C-level executive about the keys to business success, and employee with engagement numbers seemingly stuck engagement? Let’s have a look.",

        "Employee feedback is crucial for lots of different reasons. First of all, it facilitates professional growth and development by providing employees with  advancement."
    ]

    let handleLeftBtn = () => {
        if(arrayPosition <= 0){
        }else{
            setArrayPosition(arrayPosition-1)
        }
    }
    let handleRightBtn = () => {
        if(arrayPosition > feedBackArray.length-2){
        }else{
            setArrayPosition(arrayPosition+1)
        }
    }

    return(
        <div className="testimonial">
            <div className="testimonial-box-1">
                <img src={planet} alt="" />
            </div>
            <div className="testimonial-box-2">
                <h1>
                    Feedback from Our Customers
                </h1>
                <p>
                    {
                        feedBackArray[arrayPosition]
                    }
                </p>
                <h6>
                    — Ferdous - CEO of Coco
                </h6>
                <div className="testimonial-btn">
                    <button id={`testimonial-btn-left-${arrayPosition}`} onClick={handleLeftBtn}>&larr;</button>
                    <button id={`testimonial-btn-right-${arrayPosition}`} onClick={handleRightBtn}>&rarr;</button>
                </div>
            </div>
        </div>
    )
}

export default Testimonial;