import {FaFacebookF, FaInstagram } from 'react-icons/fa'
import { SiTripadvisor } from 'react-icons/si'
import { IoStar, IoStarHalf } from 'react-icons/io5'
import './index.css'

const reviewsList =[
    {
        id:1,
        name:"Anil Desai",
        userName:"@Anildesi12",
        review:"We had an amazing time in Goa, all thanks to GoaTourPackages.in. The trip was well-organized, and we loved every activity, especially the thrilling water sports. The resort was comfortable, and the staff was very accommodating. Would definitely book with them again!",
        icon: "tripadvisor",
    },
    {
    id: 2,
    name: "Sujeet Singh",
    username: "@Sujeet2290",
    review:
      "GoaTourPackages.in did a fantastic job with our vacation. The accommodations were great, and the sightseeing tours were very informative. The sunset cruise with live music and dancing was the perfect way to end our trip.",
    icon: "tripadvisor",
  },
  {
    id: 3,
    name: "Rekha Jain",
    username: "@Rekhajaino12",
    review:
      "Our Goa tour with GoaTourPackages.in was well-organized and enjoyable. The accommodation was comfortable, and the tours were informative. The highlight was the dolphin-watching trip and the thrilling water sports.",
    icon: "tripadvisor",
  },
  {
    id: 4,
    name: "Vikram",
    username: "@Vikram_rao3",
    review:
      "GoaTourPackages.in made our holiday in Goa perfect. The accommodations were comfortable, and the activities were well-planned. The sightseeing tours covered all the major attractions.",
    icon: "facebook",
  },
  {
    id: 5,
    name: "Geeta Yadav",
    username: "@Geetayadav03",
    review:
      "The mix of activities was perfect, and we got to see both the popular and less crowded spots in Goa. The dinner party cruise was a highlight, with delicious food and great music.",
    icon: "instagram",
  },
  {
    id: 6,
    name: "Laxmi",
    username: "@Laxmiyer",
    review:
      "Our Goa tour with GoaTourPackages.in was simply amazing. The package included everything we wanted, from beautiful beaches to exciting watersports.",
    icon: "facebook",
  },
]

const renderIcon = icon => {
  switch (icon) {
    case "facebook":
      return (
        <FaFacebookF className="social-icon facebook" />
      );

    case "instagram":
      return (
        <FaInstagram className="social-icon instagram" />
      );

    default:
      return (
        <SiTripadvisor className="social-icon tripadvisor" />
      );
  }
}

const CustomerReviews = () => {
  return (
    <div className="reviews-section">
      <h1 className="reviews-heading">
        Customer Reviews
      </h1>

      <div className="reviews-container">
        {reviewsList.map(eachReview => (
          <div className="review-card"  key={eachReview.id}>
            <div className="review-top-section">
              <div>
                <h1 className="customer-name"> {eachReview.name}</h1>

                <div className="stars-container">
                  <IoStar className="star-icon" />
                  <IoStar className="star-icon" />
                  <IoStar className="star-icon" />
                  <IoStar className="star-icon" />
                  <IoStarHalf className="star-icon" />
                </div>

                <p className="customer-username">{eachReview.username} </p>

              </div>

              {renderIcon(eachReview.icon)}
              
            </div>

            <hr className="line" />

            <p className="review-description">
              {eachReview.review}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews