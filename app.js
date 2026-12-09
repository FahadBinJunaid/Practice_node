import express from "express"
import dotenv from "dotenv"
import User from "./model/user.js"
import connectDB from "./DB/db.js"


dotenv.config()

const app = express()
const Port = process.env.PORT || 3000
app.use(express.json())

app.get('/', (req, res) => {
   res.status(200).json({
            status: "true",
            message: "Api health is good"
        })
})

app.post("/user", async (req, res)=>{
    const body = req.body

     let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
     
     if (!emailRegex.test(body.email)) {
        return res.status(400).json({
            status: "false",
            message: "Please enter a valid email."
        })
    }

    try {
        const data = {
            Name:body.Name,   
            email: body.email,
            password: body.password,
        }

        const user = new User(data)

        await user.save()

        return res.status(201).json({
            status:"true",
            message:"user Signup successfully!"
        })

    } catch (error) {
          if (error.code === 11000) {
            return res.status(400).json({
                status: "false",
                message: "Duplicate value already exists."
            })
        }

        return res.status(400).json({
            status: "false",
            message: error.message
        })
    }
})

async function startServer() {
    try {
        await connectDB()

        app.listen(Port, () => {
            console.log(`API is working on http://localhost:${Port}`);
        });
        
    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
}

startServer()