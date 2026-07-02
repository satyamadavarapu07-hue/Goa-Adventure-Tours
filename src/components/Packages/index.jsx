
import {
  FaCar,
  FaSwimmingPool,
  FaHotel,
  FaCoffee,
  FaCalendarAlt,
  FaStar,
} from "react-icons/fa";

import "./index.css";

const packagesList = [
  {
    id: 1,
    title: "3 Days Goa Trip Package",
    reviews: "462 Reviews",
    duration: "Duration: 3 Days + 2 Nights",
    label: "GOA TOUR PACKAGE 3D/2N",
    images: [
      "https://www.fabhotels.com/blog/wp-content/uploads/2018/07/featureImage600x400.jpg",
      "https://yaronkisawari.com/wp-content/uploads/2024/09/22/post/964/places-to-visit-in-goa-with-family.webp",       "https://www.thehosteller.com/_next/image/?url=https%3A%2F%2Fstatic.thehosteller.com%2Fhostel%2Fimages%2Fimage.jpg%2Fimage-1732169459334.jpg&w=2048&q=75",
      "https://bollywoodtrip.wordpress.com/wp-content/uploads/2015/02/goa-tour-package1.jpg" ,
    ],
  },

  {
    id: 2,
    title: "4 Day Goa Tour Package",
    reviews: "402 Reviews",
    duration: "Duration: 4 Days + 3 Nights",
    label: "GOA TOUR PACKAGE 4D/3N",
    images: [
      "https://ignitetravelsolution.com/wp-content/uploads/2023/12/Best-Goa-Tour-Packages-4.jpg",
      "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z29hfGVufDB8fDB8fHww",
      "https://resources.thomascook.in/images/holidays/sightSeeing/12714_Palolem_Beach_Goa_India_960.jpg" ,
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStRCTlOKa6lnhfvx28N24IyIeE9YdKHuntLw&s" ,
    ],
  },

  {
    id: 3,
    title: "5 Day Goa Tour Package",
    reviews: "783 Reviews",
    duration: "Duration: 5 Days + 4 Nights",
    label: "GOA TOUR PACKAGE 5D/4N",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6LbTkVoQSk4u19k-apZIaIswVlngOUNALGw&s" ,
      "https://t4.ftcdn.net/jpg/03/20/00/21/360_F_320002102_Mtgit9EEEutS4yq3A7kl2pGb4VKO6IQI.jpg",
      "https://www.travassa.in/wp-content/uploads/2023/11/Goa-Beach-Tour.jpg",
      "https://api.bookyourown.net/storage/misc/aROT3cSmG8U4cXgUExpLfMnD6etqAvWwIruTkbP0.jpg",
    ],
  },
];

const Packages = () => {
  return (
    <div className="packages-main-container">
      {packagesList.map((each) => (
        <div className="package-card" key={each.id}>
          <h1 className="package-title">{each.title}</h1>

          <div className="images-grid-container">
            <img src={each.images[0]} alt="goa" className="grid-image" />
            <img src={each.images[1]} alt="goa" className="grid-image" />
            <img src={each.images[2]} alt="goa" className="grid-image" />
            <img src={each.images[3]} alt="goa" className="grid-image" />

            <div className="package-label">
              <p>{each.label}</p>
            </div>
          </div>

          <div className="reviews-row">
            <p className="reviews-text">{each.reviews}</p>

            <div className="stars-container">
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
              <FaStar className="star-icon" />
            </div>
          </div>

          <ul className="features-list">
            <li className="feature-item">
              <FaCalendarAlt className="feature-icon" />
              <span>{each.duration}</span>
            </li>

            <li className="feature-item">
              <FaCar className="feature-icon" />
              <span>Airport/Station Pickup & Drop</span>
            </li>

            <li className="feature-item">
              <FaHotel className="feature-icon" />
              <span>Stay at Top Locations near Beach</span>
            </li>

            <li className="feature-item">
              <FaCoffee className="feature-icon" />
              <span>Breakfast Included For All Days</span>
            </li>

            <li className="feature-item">
              <FaSwimmingPool className="feature-icon" />
              <span>Stay with Swimming Pool</span>
            </li>
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Packages;