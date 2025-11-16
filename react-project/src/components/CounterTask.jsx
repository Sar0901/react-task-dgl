import React, { useState } from 'react'

const CounterTask = () => {

    const [count, setCount] = useState(0)
    const [count1, setCount1] = useState(0)

  return (
    <div>
        <h1>counter app</h1>
        <p>red click:{count}</p>
        <p>blue click: {count1}</p>
        <button onClick={()=>setCount(count+1)}>red</button>
        <button onClick={()=>setCount1(count1+1)}>blue</button>
        <button onClick={()=>window.location.reload()}>reset</button>
    </div>
  )
}

export default CounterTask