import { useState } from 'react'
import './App.css'
import Search from './components/Search';

function App() {
  const [ username, setUsername ] = useState("");

  const handleChange = (text) => {
    setUsername(text.target.value);
    console.log(username);
  }

  return (
    <div className='flex h-screen justify-center items-center'>
      <div>
        <label htmlFor="">Username : </label>
        <input type="text" onChange={handleChange} className='border p-1'/>
        <p>Your username : {username}</p>
        <Search />
      </div>
    </div>
  )
}

export default App
