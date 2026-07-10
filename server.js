const express = require('express')
const app = express();
const mongoose =require('mongoose')
const  cors  = require("cors")


const { createTask } = require("./controllers/taskControllers")
const { getTasks }= require("./controllers/taskControllers")
const { deleteTasks } =require("./controllers/taskControllers")

const MONGODB_URI= "mongodb+srv://aswinfrancis46_db_user:82hkw8hN0dnKa3fZ@cluster0.nbefczz.mongodb.net/"

mongoose.connect(MONGODB_URI).then(()=>{
    console.log("Mongo connected successfully...🥳🤩")
}).catch((err)=>{
    console.log("Mongo connection failed..😞",err)
})
app.use(express.json())
app.use(cors())
app.post("/create",createTask)
app.get("/get",getTasks)
app.delete("/delete/:id",deleteTasks)

app.listen(4040,()=>{
    console.log('Server is running on port :4040');
})