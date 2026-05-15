import Header from "../Header";
import { PiWhatsappLogoThin } from "react-icons/pi";
import {FaWallet,FaHandPointer,FaIdCard, FaBookmark, FaUserClock,} from "react-icons/fa";
import Packages from '../Packages'
import CustomerReviews from '../CustomerReviews'
import Footer from '../Footer'
import {useNavigate} from 'react-router'

import './index.css'

const Home = () => {
    const navigate = useNavigate()

    const onClickbtn = () => {
    navigate('/contact', {replace: true})
    }

    const onClickPackages = () => {
    navigate('/packages', {replace: true})
    }
    return(
        <>
        <Header/>
        <div className="home-container">
        <div className="home">
            <h2 className="home-heading">BEST GOA TOUR PACKAGES</h2>
            <p>Planning Goa Trip. Pay 30% less then Actual value on Full Tour.</p>
            <button className="home-button" onClick={onClickPackages}>GET 30% OFF ON GOA TOUR PACKAGE</button>
        </div>

        <div className="why-us-container">

            <div className="left-section">
               <p>Best Goa Tours</p>
               <h2 className="heading">WHY CHOOSE US?</h2>
               <button className="btn" onClick={onClickbtn}><PiWhatsappLogoThin  className="whatsapp-icon"/>GET DISCOUNT DETAILS & VIDEOS</button>
            </div>

            <div className="right-section">
                <div className="card">
                    <div className="hover">
                    <FaWallet className="icon" />
                    <h2>Unbeatable Prices</h2>
                    </div>
                     <p>Get the best price for your trip to Goa. Only pay for what you really need.</p>
                </div>
                <div className="card">
                    <div className="hover">
                    <FaHandPointer className="icon" />
                    <h2>Personalized Tours</h2>
                    </div>
                    <p>Experience tours designed around your interests,ensuring a journey that feels uniquely yours.</p>
                </div>

                <div className="card">
                    <div className="hover">
                    <FaIdCard className="icon" />
                    <h2>Hassle-Free Booking</h2>
                    </div>
                    <p>With 24/7 support, planning your Goa adventure is as breezy as its beaches.</p></div>
                    
                <div className="card">
                    <div className="hover">
                    <FaBookmark className="icon" />
                    <h2>Quality and Value</h2>
                    </div>
                    <p>We believe in providing premium experiences at the best value.</p>
                </div>
                
                <div className="card">
                    <div className="hover">
                    <FaWallet className="icon" />
                    <h2>Best Experience</h2>
                    </div>
                    <p>We're dedicated to making your Goa visit truly memorable.</p>
                </div>
                
                <div className="card">
                    <div className="hover">
                    <FaUserClock className="icon" />
                    <h2>24/7 Support</h2>
                    </div>
                    <p>Our team is available around the clock to assist you before and during your trip.</p>
                </div>

            </div>
        </div>
        <h2 className="packages">Best Selling Goa Tour Packages</h2>
        <p  className="packages-para">Select the Best Goa Tour Packages and surely come and enjoy your best Goa Trip.<span>Get a Special Discount on Pre-Bookings with us.</span></p>
        
        <Packages/>
        <CustomerReviews/>
        <Footer />
        </div>

        
    
        </>
    )
}
export default Home