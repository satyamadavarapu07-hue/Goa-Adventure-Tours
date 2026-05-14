
import {Navigate} from 'react-router'
import Cookies from 'js-cookie'

const ProtectedRoute = ({children}) => {
  const jwttoken = Cookies.get('jwt_token')
  if (jwttoken === undefined) {
    return <Navigate to="/login" replace:true />
  }
  return children
}
export default ProtectedRoute
