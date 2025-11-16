import React, { useState } from 'react'

const StateTask = () => {
    const [textVisible,setTextVisible] = useState(true)
    // const [button, setButton] = useState(true)
    function handleButton(){
        setTextVisible(!textVisible)
        // setButton(!button)
    }

  return (
    <div>
        <h1>{textVisible?"":"helloo everyone"}</h1>
        <button onClick={handleButton}>{textVisible?"show":"hide"}</button>
    </div>
  )
}

export default StateTask