import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String,
        required:true
    },
    roles:{
        type:String,
        enum:['user','admin'],
        default:'user'
    }
});

const Users = mongoose.models.Users || mongoose.model('Users', userSchema);

export default Users;