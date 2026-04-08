import React from 'react'
import { useNavigate } from 'react-router-dom'

const home = () => {

    const navigate = useNavigate()

    const navigation = () => {
        navigate("/useeffect")
    }
  return (
    <>
        <button onClick={() => {
            navigation()
        }}>useEffect</button>
    </>
  )
}

export default home