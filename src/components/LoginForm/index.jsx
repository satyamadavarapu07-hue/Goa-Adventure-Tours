import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showCredentials, setShowCredentials] = useState(false)

  const navigate = useNavigate()

  const onChangeUsername = event => {
    setUsername(event.target.value)
  }

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const renderPasswordField = () => (
    <>
      <label className="input-label" htmlFor="password">
        PASSWORD
      </label>
      <input
        type="password"
        id="password"
        className="password-input-field"
        value={password}
        onChange={onChangePassword}
        onFocus={() => setShowCredentials(true)}
        placeholder="Password"
      />
    </>
  )

  const renderUsernameField = () => (
    <>
      <label className="input-label" htmlFor="username">
        USERNAME
      </label>
      <input
        type="text"
        id="username"
        className="username-input-field"
        value={username}
        onChange={onChangeUsername}
        onFocus={() => setShowCredentials(true)}
        placeholder="Username"
      />
    </>
  )

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    navigate('/', {replace: true})
  }

  const onSubmitFailure = errorMsg => {
    setShowSubmitError(true)
    setErrorMsg(errorMsg)
  }

  const submitForm = async event => {
    event.preventDefault()

    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" />
  }

  return (
    <div className="login-form-container">
      <img
        src="https://t3.ftcdn.net/jpg/03/52/75/90/360_F_352759000_F6YRktcusEhwnszjokBQodmAD3dO25P7.jpg"
        className="login-img"
        alt="website login"
      />

      <form className="form-container" onSubmit={submitForm}>
        <img
          src="https://res.cloudinary.com/dhecty2l8/image/upload/v1778734032/WhatsApp_Image_2026-05-14_at_10.08.47_AM_efodjs.jpg"
          className="login-website-logo-mobile-img"
          alt="website logo"
        />

        <img
          src="https://res.cloudinary.com/dhecty2l8/image/upload/v1778734032/WhatsApp_Image_2026-05-14_at_10.08.47_AM_efodjs.jpg"
          className="login-website-logo-desktop-img"
          alt="website logo"
        />

        <div className="input-container">
          {renderUsernameField()}
        </div>

        <div className="input-container">
          {renderPasswordField()}
        </div>

        {showCredentials && (
          <p
            style={{
              width: '100%',
              marginTop: '10px',
              fontSize: '14px',
              color: '#475569',
            }}
          >
            <strong>Demo Credentials</strong>
            <br />
            Username: <strong>rahul</strong>
            <br />
            Password: <strong>rahul@2021</strong>
          </p>
        )}

        <button type="submit" className="login-button">
          Login
        </button>

        {showSubmitError && (
          <p className="error-message">*{errorMsg}</p>
        )}
      </form>
    </div>
  )
}

export default LoginForm