import { useEffect, useState } from 'react'
// import sports from './assets/sports-tools.jpg'
// import { AiFillAlert } from "react-icons/ai";
// import { AiFillAlipayCircle } from "react-icons/ai";

import './App.css'
// import { Route, Routes } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)
  const [lessCount, setLessCount] = useState(0)
  const [showName, setShowName] = useState(false)

  let std_name = ["John", "Doe", "Smith", "Jane", "Doe", "Smith", "John", "Doe", "Smith", "Jane", "Doe", "Smith"]

  const updateValue = () => {
    setCount(count + 1)
  }
  const lessValue = () => {
    setCount(count - 1)
  }
  const reset = () => {
    setCount(0)
  }
  const displayData = () => {
    setShowName(!showName )
  }
  const App = () => {

    const [count, setCount] = useState(0);

    const updateValue = () => {
      setCount(count + 1);
    }
    useEffect(() => {
      console.log("Component is mounted");
    }, [])}

    return (
      <>
      {/* <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/blogs' element={<Blog/>}/>


    </Routes> */}

      <p>Hello welcome back</p>

      <div>{count}</div>
      <br />

      <button onClick={updateValue}>Increase</button>
      <button onClick={lessValue}>Decrease</button>
      <button onClick={reset}>Reset</button>
      {showName && <ul>
        {
          std_name.map((name) => <li>{name}</li>)
        }
      </ul>}

      <button onClick={displayData}>{std_name ? 'Click to hide Students Name' : "Click to show Students Name"}</button>

    </>
  )
}

export default App;
