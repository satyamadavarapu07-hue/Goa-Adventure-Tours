import packagesData from '../../data/packages.json'
import Header from '../Header'
import {useNavigate} from 'react-router-dom'

import './index.css'

const GoaTourPackages = () => {
  const navigate = useNavigate()

    const onClickBooknow = () => {
    navigate('/contact', {replace: true})
    }

  return (
    <>
    <Header/>
    <div className="packages-bg-container">
      <h1 className="heading">Goa Tour Packages</h1>

      <div className="packages-list">
        {packagesData.map(eachPackage => (
          <div
            className="package-card"
            key={eachPackage.id}
          >
            <img
              src={eachPackage.imageUrl}
              alt={eachPackage.title}
              className="package-image"
            />

            <div className="package-content">
              <h1 className="package-title">
                {eachPackage.title}
              </h1>

              <p className="package-description">
                {eachPackage.description}
              </p>

              <h2 className="package-price">
                {eachPackage.price}
              </h2>

              <button
                type="button" className="book-btn" onClick={onClickBooknow}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default GoaTourPackages