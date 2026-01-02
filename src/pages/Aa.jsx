import React, { useEffect, useState } from 'react'

function Aa() {
    let [count, setCount]=useState(10)
    let [active,setActive]=useState(true)
    let [car,setCar]=useState({name: 'Anish' ,age: 50, address:'kapan' })
    let [data, setData]=useState([])
    useEffect(()=>{
        document.title='sir ji'
        fetch('https://dummyjson.com/products').then(a=>a.json()).then(b=>setData(b.products))
    },[])
  return (
    <div>
      A {count}
      <h2 className={active? '': 'hidden'}>Toggle</h2>
      <button onClick={()=>setCount(count+1)}>++</button>
      <button onClick={()=>setCount(count-1)}>--</button>
      <button onClick={()=>setActive(!active)}>toggle</button>
      {car.name} {car.age} {car.address}
      {data.map(a=><li key={a.id}>{a.title}</li>)}
    </div>
  )
}

export default Aa
