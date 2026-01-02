import React from 'react'
import { productList } from '../data'
import { Link, useParams } from 'react-router-dom'

function Category() {
    let {categorId}=useParams()
    let filter=productList.filter(a=>a.category==categorId)
  return (
    <div>
      <h2>category list of {categorId}</h2>
         <div className="grid grid-cols-4 gap-4">

            {filter.map((a)=><div key={a.id} className="shadow p-4">
              <Link to={`/details/${a.id}`}>
                <img src={a.thumbnail} alt="" />{a.title}
                </Link>
                {a.price}</div>)}
                </div>
    </div>
  )
}

export default Category
