import React from 'react'
import { Link } from 'react-router-dom'
const Tail = () => {
  return (
    <div className='flex gap-3 justify-center'>
        <h1 className='bg-gray-600 h-[100px] w-[300px] rounded-full'>Welcome</h1>
        <h1 >Hii</h1>
        <Link to='/map'><button>click</button></Link>
    </div>
  )
}

export default Tail