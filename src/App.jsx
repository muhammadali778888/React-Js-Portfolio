import React from 'react'
import "./App.css"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from './Pages/Home/Homescreen';
import Navbar from './Pages/Home/Navbar';
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <div>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='*' element={<div> 404 Not Found </div>} ></Route>
          </Routes>
        </div>
      </BrowserRouter >
    </div >
  )
}

export default App;