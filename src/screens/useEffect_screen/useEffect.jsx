import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const useeffect = () => {
  const [count, setCount] = useState(0);
  const navigate = useNavigate()



//   useEffect(() => {
//     setTimeout(() => {
//       setCount(count + 1);
//     }, 2000);

    
//   }, [count]);

  return (
    <>
      <div>{`count: ${count}`}</div>
      <button onClick={() => {
        navigate('/')

        
      }}>Goto home</button>
    </>
  );
};

export default useeffect;


