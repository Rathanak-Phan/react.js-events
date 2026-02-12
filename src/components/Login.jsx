import React, { useState } from 'react'

function Login() {
    const [ username, setUsername ] = useState("");
    const [ password, setPassword ] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
       
        if (username == "yousan" && password == "123"){
            alert("Login success...");
        }
        else {
            alert("Wrong password or username");
        }
    }

  return (
    <div className='h-screen flex justify-center items-center'>
        <form action="" onSubmit={handleSubmit}>
            <div className='py-5'>
                <label htmlFor="">Username : </label>
                <input type="text" onChange={(user) => {setUsername(user.target.value)}} placeholder='Enter username'/>
            </div>
            <div className='py-5'>
                <label htmlFor="">Password</label>
                <input type="text" onChange={(pass) => {setPassword(pass.target.value)}} placeholder='Enter password'/>
            </div>

            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Login