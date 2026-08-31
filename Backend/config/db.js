import mongoose from 'mongoose';

async function connectDB(){
    while(true){
        try{
        await mongoose.connect('mongodb://localhost:27017/practice',{
            serverSelectionTimeoutMS: 5000,
            connectTimeoutMS:5000,
        });
        console.log('MongoDB connected');
        break;

    }catch(err){
        console.log(err);
        console.log('Retrying connection in 5 seconds...');
        await new Promise(resolve => setTimeout(resolve, 5000));
    }
    }
}

export default connectDB;