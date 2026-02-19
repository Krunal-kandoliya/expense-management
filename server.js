const express=require('express')
const cors=require('cors')
const morgan=require('morgan')
const dotenv=require('dotenv')
const colors=require('colors')
const connectDB = require('./config/db')
dotenv.config()
connectDB()
const app=express()

app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

app.use('/api/v1/user',require('./routes/userRoute'))
app.use('/api/v1/transations',require('./routes/transationRoute'))

app.get('/',(req,res)=>{
res.send("<h1>Hello Server</h1>")
})

const PORT=8080 || process.env.PORT

app.listen(PORT,()=>{
    console.log(`server is running ${PORT}`)
})