import React from 'react'
import {Routes, Route} from 'react-router-dom'
import HomeScreen from '../screens/home/home'
import UseEffect from '../screens/useEffect_screen/useEffect'

const Routing = () => {
  return (
    <Routes>
        <Route path="/" element={<HomeScreen/>}/>
        <Route path="/useeffect" element={<UseEffect/>}/>
    </Routes>
  )
}

export default Routing