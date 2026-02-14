import { useState } from 'react'
import './App.css'
import Navber from './Navber/Navber'
import { Route, Routes } from 'react-router-dom'
import Home from './Home/Home'
import About from './About/About'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
   <Navber/>

    <Routes>

   <Route path='/Home' element = {<Home/>}/>

   <Route path='/About'element={<About/>}/>

    </Routes>
    

    </>
  )
}

export default App
