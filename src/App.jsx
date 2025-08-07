import './App.css'
import AboutPage from './Pages/AboutPage'
import HomePage from './Pages/HomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserPage from './Pages/UserPage'

function App() {

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/user/:id' element={<UserPage />} />
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
