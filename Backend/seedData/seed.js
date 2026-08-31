import mongoose from "mongoose";
import Users from "../models/users.js";

const users = [
  {
    name: "Rahul Yadav",
    email: "rahul@example.com",
    password: "Rahul@123"
  },
  {
    name: "Aman Sharma",
    email: "aman@example.com",
    password: "Aman@123"
  },
  {
    name: "Priya Singh",
    email: "priya@example.com",
    password: "Priya@123"
  },
  {
    name: "Arjun Verma",
    email: "arjun@example.com",
    password: "Arjun@123"
  },
  {
    name: "Neha Gupta",
    email: "neha@example.com",
    password: "Neha@123"
  }
];

await mongoose.connect("mongodb://localhost:27017/practice",{
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS:5000,

});

await Users.deleteMany({});
await Users.insertMany(users);

console.log("Users seeded successfully");

await mongoose.connection.close();