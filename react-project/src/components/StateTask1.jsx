import React, { useState } from 'react'

const StateTask1 = () => {

    const [inputValue, setInputValue] = useState("")


    function handleInput(e){
        setInputValue(e.target.value)
    }
    function handleCapital(){
        // setHandleLetter(true)
        setInputValue(inputValue.toUpperCase())
    }
    function handleSmall(){
        setInputValue(inputValue.toLowerCase())

    }
    function handleReset(){
        setInputValue("")
    }
  return (
    <div>
        <h1>{inputValue}</h1>
        <input type="text" value={inputValue} onChange={handleInput}/>
        <button onClick={handleCapital}>capital</button>
        <button onClick={handleSmall}>small</button>
        <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default StateTask1