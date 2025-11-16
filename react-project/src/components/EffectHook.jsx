import React, { useEffect, useState } from 'react'

const EffectHook = () => {

    const [count, setCount] = useState(0)
    const [content, setContent] = useState("")

    useEffect(()=>{
        // setTimeout(() => {
        //     console.log("count")
        //     setCount(count+1)
        // }, 1000);
        fetch("https://catfact.ninja/fact")
        .then((res)=>res.json())
        .then((data)=>setContent(data))
        .catch((err)=>console.log(err))
    },[count])
  return (
    <div>
        <h1>{count}</h1>
        <h1>{content.fact}</h1>
        <button onClick={()=>{setCount((c)=>c+1)}}>count</button>
    </div>
  )
}

export default EffectHook