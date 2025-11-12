import { useState } from "react"

const Usestate = () => {
    const [color,setColor]=useState('black')
    const clr=()=>{
        setColor(item=>item=='black'? 'red': 'black')

        }
    
  return (
    <div style={{backgroundColor:color}} className="h-[500px] w-[500px] ml-[500px] mt-40">
        <button onClick={clr} className=' text-white w-[100px] h-[50px] font-bold rounded-2xl border border-white ml-[200px] mt-56'>Click Me!</button>

    </div>
  )
}

export default Usestate