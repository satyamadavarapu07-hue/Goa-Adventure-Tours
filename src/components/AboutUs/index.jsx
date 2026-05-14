import Header from '../Header'
import Footer from '../Footer'
import CustomerReviews from '../CustomerReviews'
import { PiWhatsappLogoThin } from "react-icons/pi"
import {useNavigate} from 'react-router'

import './index.css'
const AboutUs = () =>{
    const navigate = useNavigate()

    const onClickbtn = () => {
    navigate('/contact', {replace: true})
    }
    return(
        <>
        <Header/>
        <div className="about-container">
        <h2 className='about-heading'>We Offer Adventure Activities and Goa Tour Packages</h2>
        <p className='about-para'>Goa is one of the magnetic tourist destinations of India that grab the attention of local and foreign tourists throughout the year.
            It has everything that will easily fit your requirements to make your vacation unforgettable. With our tour packages, you will have the opportunity to explore both sides of this beach state. One side of this state has true and old beauty that you can enjoy by exploring the fishing villages of Goa. The second side of this state displays the beaches, parties, watersports, and delicious seafood, which are fully packed with fun. With our tour packages, you will enjoy flea markets, visit old-age churches and temples, adventure activities, wildlife, and many more. Our tour package will cover the beauty of this beach paradise that you can experience with every turn of your Goa Trip.
            After intensive groundwork for more than 8 years, we discovered a lot of scuba locations uncrowded and rich in underwater life which can't be found if you have never been there.</p>
        <button className="btn" onClick={onClickbtn}><PiWhatsappLogoThin  className="whatsapp-icon"/>GET DISCOUNT DETAILS & VIDEOS</button>
        </div>
        < CustomerReviews/>
        <Footer/>
        
        </>
    )
}
export default AboutUs




