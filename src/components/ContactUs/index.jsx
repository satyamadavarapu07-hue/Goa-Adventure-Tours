import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelopeOpenText,
} from 'react-icons/fa'

import {useState} from 'react'
import Header from '../Header'
import Footer from '../Footer'
import SuccessView from '../SuccessView'
import {useNavigate} from 'react-router'

import './index.css'

const ContactUs = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
   const navigate = useNavigate()

  const onSubmitForm = event => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  const onClickBookNewTrip = () => {
    setIsSubmitted(false)
    navigate('/packages', {replace: true})
  }

  if (isSubmitted) {
    return (
      <SuccessView onClickBookNewTrip={onClickBookNewTrip} />
    )
  }

  return (
    <>
      <Header />

      <div className="contact-section">
        <h1 className="main-heading">GET IN TOUCH WITH US</h1>

        <div className="contact-cards-container">
          <div className="contact-card">
            <FaPhoneAlt className="contact-icon" />

            <h1 className="contact-title">+91 787463941</h1>

            <p className="contact-description">
            For Goa Tour Package
            </p>
          </div>

          <div className="contact-card">
            <FaWhatsapp className="contact-icon" />

            <h1 className="contact-title">Chat with Us</h1>

            <p className="contact-description">
              For Goa Adventure Activities
            </p>
          </div>

          <div className="contact-card">
            <FaEnvelopeOpenText className="contact-icon" />

            <h1 className="contact-title email-text">
              example@goatourpackages.in
            </h1>

            <p className="contact-description">
              Send your enquiry to us.
            </p>
          </div>
        </div>

        {/* Form */}

        <h1 className="form-heading">CONTACT US</h1>

        <form
          className="contact-form"
          onSubmit={onSubmitForm}
        >
          <div className="input-row">
            <div className="input-container">
              <label className="label-text">
                Name <span>*</span>
              </label>

              <input
                type="text"
                placeholder="Name"
                className="input-field"
                required
              />
            </div>

            <div className="input-container">
              <label className="label-text">
                Email <span>*</span>
              </label>

              <input
                type="email"
                placeholder="Email"
                className="input-field"
                required
              />
            </div>
          </div>

          <div className="input-row">
            <div className="input-container">
              <label className="label-text">
                Phone No <span>*</span>
              </label>

              <input
                type="text"
                placeholder="Phone No"
                className="input-field"
                required
              />
            </div>

            <div className="input-container">
              <label className="label-text">
                Trip Tentative Date
              </label>

              <input
                type="date"
                className="input-field"
              />
            </div>

            <div className="input-container">
              <label className="label-text">
                No. of Persons
              </label>

              <input
                type="number"
                placeholder="No. of Persons"
                className="input-field"
              />
            </div>
          </div>

          <div className="textarea-container">
            <label className="label-text">
              Message
            </label>

            <textarea
              rows="5"
              placeholder="Enter your message"
              className="textarea-field"
            ></textarea>
          </div>

          <button
            type="submit"
            className="submit-button"
          >
            Submit
          </button>
        </form>
      </div>

      <Footer />
    </>
  )
}

export default ContactUs