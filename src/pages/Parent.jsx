import React from 'react'
import Child from './Child'
import img1 from '../images/prof1.jpg'
import img2 from '../images/prof2.jpg'
import img3 from '../images/prof3.jpg'
import img4 from '../images/prof4.jpg'
import img5 from '../images/prof5.jpg'
import img6 from '../images/prof6.jpg'

const Parent = () => {
  return (
    <div>
    <div className='container'>
      <div className='lu'>
        <Child img={img1} name="Anami Jonson" job="Developer"/></div>
        <Child img={img2} name="Linda Larson" job="Manager"/>
        <Child img={img3} name="Marry Hudson" job="Designer"/>
      </div>
      <div className='container2'>
        <Child img={img4} name="Nina Hudson" job="Designer"/>
        <Child img={img5} name="Margo Larson" job="Manager"/>
      
      <div className='ll'>
        <Child img={img6} name="Nicole Scavo" job="Manager"/>
      </div>
      </div>

    </div>
    
  )
}

export default Parent