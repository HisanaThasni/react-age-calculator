import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Pages/LandingPage'
import AgeCalculator from './Pages/AgeCalculator'
import Pnf from './Pages/Pnf'
import Header from './Components/Header'
import Footer from './Components/Footer'

function App() {
  

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/age' element={<AgeCalculator/>}/>
        <Route path='*' element={<Pnf/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
