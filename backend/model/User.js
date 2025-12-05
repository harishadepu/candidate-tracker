import mongoose from 'mongoose'

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    position:{
        type:String,
        required:true
    },
    experience:{
        type:String,
        required:true
    },
    status:{
        type:String
    }
})

const User = mongoose.model("User",userSchema)
export default User;