import React, { useState, axios } from 'react'

const Axios = () => {

    const [content, setContent] = useState("")

    function handle(){
        axios.get("https://catfact.ninja/fact")
        .then((res)=>setContent(res.data.fact ))
    }
  return (
    <div>
        <h1>{content}</h1>
        <button onClick={handle}>generate</button>
    </div>
  )
}

export default Axios