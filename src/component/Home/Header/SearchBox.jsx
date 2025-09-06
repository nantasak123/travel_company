// css file
import "../../../css/Home/Header/SearchBox.css"
import 'react-datepicker/dist/react-datepicker.css';
// package
import { useState } from "react"
// image file
import downArrow from "../../../assets/Home/Header/down-arrow.svg"
// component
import {Button} from "../add-on/Button.jsx"
import DatePicker from "react-datepicker"


export function SearchBox(){
    let [openLocation,setOpenLocation] = useState(false)
    let [openDate,setOpenDate] = useState(false)
    let [openPrice,setOpenPrice] = useState(false)
    let [getLocation,setGetLocation] = useState("Select location")
    let [getPrice,setGetPrice] = useState("0 Bath")

    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    let getStartDay = () => {
        if(startDate == null || endDate == null){
            return "Reserve the date"
        }else{
            let result = `${startDate.toLocaleDateString('en-GB',{
                day: 'numeric',
                month: 'long',
            })} - ${
                endDate.toLocaleDateString('en-GB',{
                day: 'numeric',
                month: 'long',
                })
            }` 
            return result
        }
    }

    let chechStatus = (status) => {
        if(status == true){
            return "open"
        }else{
            return "close"
        }
    }
    let handleLocation = (even) => {
        setGetLocation(even.target.textContent)
        setOpenLocation(!openLocation)
    }
    let handlePricce = (even) => {
        setGetPrice(even.target.textContent)
        setOpenPrice(!openPrice)
    }

    return(
        <div className="header-search">
            <div className="header-search-box">
                <div className="header-location">
                    <label onClick={() => setOpenLocation(!openLocation)}>
                        Location 
                        <img src={downArrow} alt="" />
                    </label>
                    <div className={`location-list-${chechStatus(openLocation)}`}>
                        <span onClick={(e) =>  handleLocation(e)} >Brunei</span>
                        <span onClick={(e) =>  handleLocation(e)}>Singapore</span>
                        <span onClick={(e) =>  handleLocation(e)}>Thailand</span>
                    </div>
                    <h3>{getLocation}</h3>
                </div>
                <hr />
                <div className="header-date">
                    <label onClick={() => setOpenDate(!openDate)} >
                        Date 
                        <img src={downArrow} alt="" />
                    </label>
                    <div className={`date-list-${chechStatus(openDate)}`}>
                        <DatePicker
                            selected={startDate}
                            onChange={(d) => {
                            const [start, end] = d;
                            setStartDate(start);
                            setEndDate(end);
                            }}
                            startDate={startDate}
                            endDate={endDate}
                            selectsRange
                            locale="th"
                            dateFormat="dd/MM/yyyy"
                            inline
                        />
                    </div>
                    <h3>{getStartDay()}</h3>
                </div>
                <hr />
                <div className="header-price">
                    <label onClick={() => setOpenPrice(!openPrice)} >
                        Avg.Price 
                        <img src={downArrow} alt="" />
                    </label>
                    <div className={`price-list-${chechStatus(openPrice)}`}>
                        <span onClick={(e) => handlePricce(e)}>10,000 Bath</span>
                        <span onClick={(e) => handlePricce(e)}>30,000 Bath</span>
                        <span onClick={(e) => handlePricce(e)}>50,000 Bath</span>
                    </div>
                    <h3>{getPrice}</h3>
                </div>
            </div>

            <Button text="Explore →" />

        </div>
    )
}