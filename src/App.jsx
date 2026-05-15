import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Reviews from './components/Reviews'
import GoaTourPackages from './components/GoaTourPackages'
import LoginForm from './components/LoginForm'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'

import './App.css'

const App = ()=> {
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginForm/>}/>
      <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
      <Route path="/about" element={<ProtectedRoute><AboutUs/></ProtectedRoute>}/>
      <Route path="/contact" element={<ProtectedRoute><ContactUs/></ProtectedRoute>}/>
      <Route path="/reviews" element={<ProtectedRoute><Reviews/></ProtectedRoute>}/>
      <Route path="/packages" element={<ProtectedRoute><GoaTourPackages/></ProtectedRoute>}/>
      <Route path="*" element={<NotFound/>}/>
      </Routes>
      </BrowserRouter>
  )
}
export default App