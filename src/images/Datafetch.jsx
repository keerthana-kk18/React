import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Datafetch = () => {
    const[data,setdata]=useState([]);

    const fetchdata=async()=>{
        const response=await axios.get("https://jsonplaceholder.typicode.com/albums")
        setdata(response.data);
        console.log(data);
        
    }
     useEffect(()=>{
            fetchdata();
        },[])
  return (
   <div>
        {/* <button onClick={fetchdata}>Click</button> */}
        <div>{
            data.map((item)=>(
               <div className='shadow-xl bg-green-300 min-h-screen flex flex-col items-center justify-center w-[500px] ml-[500px]'>
                    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
                    <h1 className='font-bold'>{item.userId}</h1>
                     <h1 className='font-semibold'>{item.id}</h1>
                     <h1>{item.title}</h1>
                     </div>
                    </div>


            ))
            }
        </div>
    </div>
  )
}

export default Datafetch