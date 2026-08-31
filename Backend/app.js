import dotenv from "dotenv";
dotenv.config();
import express from "express";
import userRoutes from "./routes/users.js";
import connectDB from "./config/db.js";


const app = express();


const port = 5000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/users",userRoutes);

connectDB();

app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    res.status(status).json({ error: message });
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})

