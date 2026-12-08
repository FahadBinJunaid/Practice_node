import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const Port = process.env.PORT || 3000

app.post("/user",(req, res)=>{
    
})

app.listen(Port, (req, res)=>{
    console.log(`API is working on local:host//${Port}}`)
})