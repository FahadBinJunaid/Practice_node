import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const Port = process.env.PORT || 3000
app.use(express.json())
app.post("/user",(req, res)=>{
    const body = req.body

    if(body.)
})

app.listen(Port, (req, res)=>{
    console.log(`API is working on local:host//${Port}}`)
})
