import React, { useState } from 'react'

const User = () => {
    const[data,setdata]=useState(
        {
            Name:"",
            Age:""
        }
    )
    const[subdata,setsubdata]=useState([])
    const handlechange=(event)=>{
        setdata({...data,[event.target.name]:event.target.value})
    }
    const handlesubmit=(event)=>{
        event.preventDefault()
        setsubdata([...subdata,data])
        setdata(
            {
                Name:"",
                Age:""
            }
        )
        console.log(data);
        
    }
  return (
    <><div className='bg-slate-200 w-[800px] h-[500px]'>
        <form action="" onSubmit={handlesubmit}>
            <div className='text-xl'>
            <label htmlFor="" className='mt-10'>Name</label>
            <input onChange={handlechange} type="text" name='Name' value={data.Name}/>
            <label htmlFor="">Age</label>
            <input onChange={handlechange} type="text" name='Age' value={data.Age}/><br></br>
            </div>
            <button className='text-white bg-blue-800 font-bold w-[100px] h-[40px] text-xl mt-32 rounded-xl ml-[200px]'>Submit</button>
        </form>
        {/* <h3 className="text-lg font-semibold mt-6">Submitted Users:</h3> */}
        
    </div>
    {subdata.map((user, index) => (
        <div key={index} className="mt-2 p-2 border rounded bg-white">
          <p><strong>Name:</strong> {user.Name}</p>
          <p><strong>Age:</strong> {user.Age}</p>
        </div>
      ))} 
      </>
  )
}

export default User