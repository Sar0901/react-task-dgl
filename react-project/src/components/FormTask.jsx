import React, { useState } from 'react'

const FormTask = () => {
    const [name, setName] = useState("")
    const [age,setAge] = useState("")
    const [mail,setMail] = useState("")
    const [password,setPassword] = useState("")
    const [form,setForm] = useState(false)

    function submitForm(e){
        e.preventDefault()
        setForm(!form)
    }
    function nameValue(e){
        setName(e.target.value)
    }
    function emailValue(e){
        setMail(e.target.value)
    }
    function ageValue(e){
        setAge(e.target.value)
    }
    function passValue(e){
        setPassword(e.target.value)
    }


  return (
    <div style={{padding:"20px"}}>
        <form action="" onSubmit={submitForm}>

        <label htmlFor="name">Name:</label>
        <input type="text" name='name' onChange={nameValue} placeholder='enter your name' /><br />
        <label htmlFor="age">Age:</label>
        <input type="number" name='age' onChange={ageValue} placeholder='enter your age' /><br />
        <label htmlFor="email">Email:</label>
        <input type="email" name='email' onChange={emailValue} placeholder='enter your email' /> <br />
        <label htmlFor="password">Password:</label>
        <input type="password" name='password' onChange={passValue} placeholder='enter your password' />
        <button type='submit'>submit</button>
        </form>
        {
            form && <p>my name is {name},I'm {age} years old and my email id is {mail}</p>
        }
    </div>
  )
}

export default FormTask