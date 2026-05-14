import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

import "./index.css";

const Footer =() =>{
    return(
        <footer className="footer-section">
            <div className="footer-container">
                
                <div className="footer-card">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJKv-RVQ0hrgV4lcsKsuOwrz-B9GTuWnYAOg&s" alt="tour-logo" className="footer-logo"/>
                    <p className="footer-description">  We strive to provide the best services in Goa. Contact our trip advisor to get special offers & information about Goa Tour Packages & Adventure Activities before planning your trip.</p>
                </div>

                <div className="footer-card">
                    <h1 className="footer-heading">Top Goa Tour Packages</h1>
                    <ul className="footer-list">
                        <li>3 Day Goa Tour Package</li>
                        <li>4 Day Goa Tour Package</li>
                        <li>5 Day Goa Tour Package</li>
                    </ul>
                    
                    <h1 className="footer-heading other-links"> Other Links</h1>
                    <ul className="footer-list">
                        <li>Scuba Diving in Goa</li>
                        <li>Watersports in Goa</li>
                        <li>Contact Us</li>
                        <li>Refund & Cancellation</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        </ul>
                </div>
                <div className="footer-card">
                    <h1 className="footer-main-heading">Goa Tour Package</h1>
                    <p className="contact-text">Tour Package:<span className="contact-highlight">{" "} +917827453851 </span></p>
                    <p className="contact-text">Mail Us:<span className="contact-highlight">{" "}Example@goatourpackages.in</span></p>
                    <div className="social-icons-container">
                        <FaInstagram className="icon" />
                        <FaFacebookF className="icon" />
                    </div>
                </div>

            </div>
        </footer>
    )
}
export default Footer 