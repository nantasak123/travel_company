// component
import Header from "./Header/Header";
import Services from "./Services/Services";
import Packages from "./Packages/Packages";
import Destination from "./Destination/Destination";
import Testimonial from "./Testimonial/Testimonial";
import Places from "./Places/Places";
import Footer from "./Footer/Footer";
// css file
import "../../css/Home/Home.css"
import "../../css/root.css"

function Home(){
    return(
        <div className="home">
            <Header/>
            <Services/>
            <Packages/>
            <Destination/>
            <Testimonial/>
            <Places/>
            <Footer/>
        </div>
    )
}

export default Home;