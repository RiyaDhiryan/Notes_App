import { useEffect } from 'react';
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import Update from '../Section/Update.jsx';

function App() {
  
  return(
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/edit/:id' element={<Update/>}/>
      </Routes>
    </div>
  )
}

export default App
