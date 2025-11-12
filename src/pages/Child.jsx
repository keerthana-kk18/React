import React from 'react'
import Parent from './Parent'
const Child = (props) => {
  return (
    <div className='child'>
      <img src={props.img} alt={props.name} width="200"/>
        <h1>{props.name}</h1>
        <h4>{props.job}</h4>
    </div>
  )
}
export default Child