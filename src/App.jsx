import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './pages/About'
import Detail from './pages/Detail'
const App = () => {
  return (
    <div className='h-screen bg-black text-shadow-amber-50'>
     <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/about/:id' element={<Detail/>}/>



      </Routes>

     <Footer/>
      </div>
  )
}

export default App