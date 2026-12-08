import mongoose from "mongoose";

const userScheme = mongoose.Schema({
    Name: String,
    email: {
        type: String,
        unique: true,
        required : true
    },
    password: {
        type: String,
        required : true,
    },
})


const user = mongoose.model("user",userScheme)


export default user