import Users from "../models/users.js";
import ExpressError from "../ExpressError.js";
import { generateToken } from "../utils/jwt.js";
import bcrypt from "bcrypt";

export const getUsers = async (req,res,next)=>{
    try{

        const response = await Users.find();
        if(!response){
            return next(new ExpressError(404, "No users found"));
        }
        res.status(200).json(response);

    }catch(err){
        return next(new ExpressError(500, err.message));
    }
}

export const createUser = async (req,res,next)=>{
    try{
        const {name,email,password,roles} = req.body;
        if(!name || !email || !password){
            return next(new ExpressError(400, "Name, email and password are required"));
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const newUser = new Users({name,email,password: hashedPassword, roles});
        await newUser.save();
        
        const token = generateToken({ id: newUser._id, roles: newUser.roles });
        res.status(201).json({ user: newUser, token });

    }catch(err){
        return next(new ExpressError(500, err.message));
    }
}

export const getUserById = async (req,res,next)=>{
    try{
        const {id} = req.params;
        const user = await Users.findById(id);
        if(!user){
            return next(new ExpressError(404, "User not found"));
        }
        res.status(200).json(user);
    }catch(err){
        return next(new ExpressError(500, err.message));
    }
}

export const updateUser = async (req,res,next)=>{
    try{
        const {id}=req.params;
        const {name,email,password,roles} = req.body;
        
        const updateData = {name, email, roles};
        
        if (password) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }
        
        const user = await Users.findByIdAndUpdate(id, updateData, {new:true});
        res.status(200).json(user);
    }catch(err){
        return next(new ExpressError(500, err.message));
    }

}

export const deleteUser = async (req,res,next)=>{
    try{
        const {id} = req.params;
        if(!id){
            return next(new ExpressError(400, "User id is required"));
        }
        const response = await Users.findByIdAndDelete(id);
        if(!response){
            return next(new ExpressError(404, "User not found"));
        }
        res.status(200).json({message: "User deleted successfully"});
    }catch(err){
        return next(new ExpressError(500, err.message));
    }
}   

export const loginUser = async (req,res,next)=>{
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return next(new ExpressError(400, "Email and password are required"));
        }
        const user = await Users.findOne({email});
        
        const isMatch = user ? await bcrypt.compare(password, user.password) : false;
        
        if(!user || !isMatch){
            return next(new ExpressError(401, "Invalid email or password"));
        }
        
        const token = generateToken({ id: user._id, roles: user.roles });
        res.status(200).json({ token, message: "Logged in successfully" });
    }catch(err){
        return next(new ExpressError(500, err.message));
    }
}