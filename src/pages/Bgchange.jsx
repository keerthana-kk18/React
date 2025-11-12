import React, { useContext } from 'react'
import Themecontext from './Themecontextt'

const Bgchange = () => {
    const value=useContext(Themecontext)
    console.log(value);
    
  return (
    <div className={`${value.theme=='bg-white'?'bg-white':'bg-black'} h-96` }>
        <div>Hello</div>
        <button onClick={value.toggle}>Click</button>
    </div>
  )
}

export default Bgchange