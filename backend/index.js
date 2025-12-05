import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDb from './db.js'

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.listen(port,()=>{
    console.log(`server runnning at ${port}`)
    connectDb()
})