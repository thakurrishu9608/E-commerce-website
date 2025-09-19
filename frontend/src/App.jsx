import { useState } from 'react'

import './App.css'
import {  Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Registration from './pages/Registration'
import Nav from './components/Nav'
import { userDataContext } from './context/UserContext'
import { useContext } from 'react'
import Collections from './pages/Collections'
import Product from './pages/Product'
import Contact from './pages/Contact'
import About from './pages/About'
import { useLocation } from 'react-router-dom'
import { Navigate } from 'react-router-dom'



function App() {
  let{userData} = useContext(userDataContext)
  let location = useLocation();

  

  return (
    <>
    {userData && <Nav/>}
      <Routes>
        <Route path="/login" element={userData ?(<Navigate to ={location.state?.from || "/"}/>) :(<Login/>)} />


        <Route path="/signup" element={userData ?(<Navigate to ={location.state?.from || "/"}/>) :(<Registration/>)}/>

        
        <Route path="/" element={userData ? <Home /> :<Navigate to ="/login" state ={{from:location.pathname}}/>} />

        <Route path="/collections" element={userData ? <Collections/> :<Navigate to ="/login" state ={{from:location.pathname}}/>}/>

        <Route path="/product"  element={userData ? <Product /> :<Navigate to ="/login" state ={{from:location.pathname}}/>}/>

        <Route path="/contact" element={userData ? <Contact/> :<Navigate to ="/login" state ={{from:location.pathname}}/>}/>

        <Route path ="/about" element={userData ? <About/> :<Navigate to ="/login" state ={{from:location.pathname}}/>}/>
        

     
         </Routes>
    </>
  )
}

export default App
