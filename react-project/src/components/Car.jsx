import React, { useState } from 'react'
import '../App.css'

function Car() {
    const [details, setDetails] = useState({
        name: "yamaha",
        model: "fz",
        year: 2025,
        color: "red"
    })
    function handleYear() {
        // setDetails({...details,year:2026})
        setDetails((prev) => { return { ...prev, year: 2027, color: "black" } }) 
    }
    return (
        <div className='text-center'>
            <h1>name of the bike is {details.name}, model is {details.model}, year:{details.year} and color is {details.color}</h1>
            <button onClick={handleYear}>click</button>
        </div>
    )
}

export default Car