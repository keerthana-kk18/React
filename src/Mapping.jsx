import React from 'react'
import img from './images/shoes.webp'
import img2 from './images/airpods.webp'
import img3 from './images/watch.jpg'
import img4 from './images/iphone.avif'
import './mapping.css'
import { IoStar } from "react-icons/io5";

const Mapping = () => {
    const data=[{img:img,name:"Shoes",disc:"Lorem ipsum dolor sit amet,consectetur adipisicing elit",price:"$100.00"},
    {img:img2,name:"Earphone",disc:"Lorem ipsum dolor sit amet,consectetur adipisicing elit",price:"$40.00"},
    {img:img3,name:"Watch",disc:"Lorem ipsum dolor sit amet,consectetur adipisicing elit",price:"$70.84"},
    {img:img4,name:"Mobile",disc:"Lorem ipsum dolor sit amet,consectetur adipisicing elit",price:"$1000.84"}]
  return (
   <> <div className='a'>
        {data.map((item,index)=>
        <div key={index} className='card'>
            <img src={item.img} alt="" width={200} height={200}/>
            <h2>{item.name}</h2>
            <h4>{item.disc}</h4>
            <h2>{item.price}</h2>
            <IoStar  className='gh'/>
            <IoStar className='gh'/>
            <IoStar className='gh'/>
            <IoStar className='gh'/>
            <IoStar/>
            <br></br>
            <br></br>
            <br></br>
            <input type="button" value="Buy Now" className='btn'></input>
            </div>
            )}
    </div>
    </>
  )
}

export default Mapping