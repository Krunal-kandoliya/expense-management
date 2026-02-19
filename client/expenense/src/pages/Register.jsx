import React,{useState,useEffect} from 'react'
import {Form,Input, message } from 'antd'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Spinner from '../components/Spinner'

const Register =()=>{
const navigate=useNavigate()
const[loading,setloading]=useState(false)

    const submithandler=async(values)=>{
try {
    setloading(true)
   await axios.post('http://localhost:8080/api/v1/user/register',values)
   message.success('registeration succesfull') 
   setloading(false)
   navigate('/login')
} catch (error) {
    console.log(error)
    setloading(false)
    message.error('invalid username and password')
}
    }

    useEffect(() => {
  if(localStorage.getItem('user')){
    navigate('/')
  }
    }, [navigate])
    

return(
    <>
    <div className='register-page' >
        {loading && <Spinner/>}
   <Form layout='vertical' onFinish={submithandler} >
    <h1>Register Foam</h1>
<Form.Item label='Name' name='name'>
    <Input/>
</Form.Item>
<Form.Item label='Email' name='email'>
    <Input type='email' />
</Form.Item>
<Form.Item label='Password' name='password'>
    <Input type='password'/>
</Form.Item>
<div className='d-flex justify-content-center'>
    <Link to='/login' >Already Register ? check Here To Login</Link>
    <button className='btn btn-primary' >Register</button>
</div>
   </Form>
    </div>
    </>
)
}

export default Register