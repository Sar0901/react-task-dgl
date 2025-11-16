import React from 'react'
import data from '../assets/companies.json'
const Map = () => {
  return (
    <div>
        {data.map((d,i,a)=>{
            return <div key={i}>
                {/* <h1>{d.company}</h1> */}
                {/* {d.employees[0].skills} */}
                {/* a is used to retrieve all the data as a sting structure */}
                {JSON.stringify(a)}    
            </div>
        })}
    </div>
  )
}

export default Map