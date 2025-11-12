import React, { useState } from 'react'

const Forms = () => {
    const[count,setCount]=useState(0)
    const increment=()=>{
        setCount(count+1);
    }
    let decrement=()=>{
        if(count>0){
            setCount(count-1);
        }
        
    }
      return (
        <>
    <div>{count}</div>
    <div onClick={increment}>Increment</div>
    <civ onClick={decrement}>Decrement</civ>
    </>
  )
}

export default Forms