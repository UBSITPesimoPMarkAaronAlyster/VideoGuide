const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

//Connection String Database 

mongoose.connect("mongodb://20246896_db_user:Alyzter012345@ac-czbzu0t-shard-00-00.n6kct5o.mongodb.net:27017,ac-czbzu0t-shard-00-01.n6kct5o.mongodb.net:27017,ac-czbzu0t-shard-00-02.n6kct5o.mongodb.net:27017/apptech?ssl=true&replicaSet=atlas-765v9h-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

//Schema + Model
const userSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    password: String,
});

const User = mongoose.model("registration", userSchema, "Registration")

//Routes
app.post("/register", async(req,res)=> {
    try{
        const user = await User.create(req.body);
        res.json({message: "User registration successfully.", user});
    }catch(err) {
        res.status(500).json({error:err.message});
    }
})

//start the server
app.listen(5000, () => console.log("Server running on port 5000"));

