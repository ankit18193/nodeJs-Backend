import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'
// import { response } from 'express'

function App() {
  const [jokes,setjokes]= useState([])

  useEffect(()=>{
    axios.get("/api/jokes")
    .then((response)=>{
      setjokes(response.data)
    })
    .catch((error)=>{
      console.error(error)
    })
  })

  return (
    <>
    <h1>frontend + Backend</h1>
    <h3>JOKES: {jokes.length}</h3>
    <div>
      {
        jokes.map((joke,index)=>(
            <div key={joke.id}>
              <h1>{joke.title}</h1>
              <p>{joke.content}</p>

            </div>
        ))
      }
    </div>


    </>
  )
}

export default App
