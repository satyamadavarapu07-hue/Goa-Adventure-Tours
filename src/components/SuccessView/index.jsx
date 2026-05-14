import './index.css'

const SuccessView = props => {
  const {onClickBookNewTrip} = props

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon-container">
          <p className="tick-mark">✓</p>
        </div>

        <h1 className="success-heading">
          Awesome! Your booking has been confirmed
        </h1>

        <button
          type="button"
          className="book-trip-btn"
          onClick={onClickBookNewTrip}
        >
          Book New Trip
        </button>
      </div>
    </div>
  )
}

export default SuccessView