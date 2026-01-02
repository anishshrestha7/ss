import React from 'react'
import { useParams } from 'react-router-dom'
import { productList } from '../data'

function Details() {
    let {id}=useParams()
    let find=productList.find(a=>a.id==id)
  return (
    <div className='container mx-auto'>Details of {find.title}
    <p>{find.description}</p> 
    <img src={find.thumbnail} alt="" />
    </div>
  )
}

export default Details