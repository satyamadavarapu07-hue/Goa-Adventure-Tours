import './index.css'
import { Link } from 'react-router'
import Cookies from 'js-cookie'
import {useNavigate} from 'react-router'

const Header = () => {
  const navigate = useNavigate()
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }
  return (
    <div className="header-container">
      <nav className="nav-container">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJKv-RVQ0hrgV4lcsKsuOwrz-B9GTuWnYAOg&s"
          alt="logo"
          height="65px"
          width="100px"
        />

        <ul className="ul-list">
          <li>
            <Link to="/">HOME</Link>
          </li>
          <li>
            <Link to="/packages">GOA TOUR PACKAGES</Link>
          </li>

          <li>
            <Link to="/about">ABOUT US</Link>
          </li>

          <li>
            <Link to="/reviews">REVIEWS</Link>
          </li>

          <li>
            <Link to="/contact">CONTACT US</Link>
          </li>
        </ul>
        <button  onClick={onClickLogout} className='logout'>Logout</button>
      </nav>
    </div>
  )
}

export default Header