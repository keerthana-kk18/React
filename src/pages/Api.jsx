import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Api = () => {
    const[data,setdata]=useState([]);

    const fetchdata=async()=>{
        const response=await axios.get("https://jsonplaceholder.typicode.com/todos")
        setdata(response.data);
        console.log(data);
        
    }
    useEffect(()=>{
        fetchdata();
    },[])
  return (
    <div>
        <button onClick={fetchdata}>Click</button>
        <div>{
            data.map((item)=>(
                <div>
                    <h1>{item.title}</h1>
                    <h1>{item.id}</h1>
                    </div>

            ))
            }
        </div>
    </div>
  )
}

export default Api