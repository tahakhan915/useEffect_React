import React from 'react'
import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Routing from './utils/routes'

const App = () => {
  return (
    <BrowserRouter>
      <Routing/>
    </BrowserRouter>
  )
}

export default App