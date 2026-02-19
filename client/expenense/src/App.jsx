
import React from 'react'
import { Routes,Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'


const App = () => {
  
  return (
    <>
    <Routes>
      <Route path='/' element={
        <Proctedroute>

          <Home/>
        </Proctedroute>
      }/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    </>
  )
}

export function Proctedroute({children}){
  if(localStorage.getItem('user')){
    return children
  }else{
  return <Navigate to='/login' />
  }
}

export default App
