import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Detail = () => {
    const param=useParams()  // to check dynamic links enter by user 
    console.log(param.id);
    const naviagte=useNavigate()
    const navigaebtn=()=>{
        naviagte("/")
    }
  return (
    <>
    <div>Detail</div>
    <h2>Details page</h2>
    <button onClick={navigaebtn}>Back to Home</button>
    </>
  )
}

export default Detail