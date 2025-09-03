const dotenv=require("dotenv");
const express=require("express");
const app=express();
const connectDB=require("./config/db")
const task=require('./routes/task')
const cors=require("cors")

app.use(cors());
dotenv.config();
app.use(express.json())
app.use('/',task)
connectDB();

app.get("/",(req,res)=>{
    res.status(200).send('hello');
})
const PORT=5000;
app.listen(PORT,()=>{
    console.log(`Server is listening on http://localhost:${PORT} `)
})