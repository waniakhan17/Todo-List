const mongoose=require("mongoose");
const taskSchema=new mongoose.Schema({
    task:{
        type:String,
        required:true
    },
    checked:{
        type:Boolean,
        default:false
    }
    }
    ,{timestamps:true});
const Task=mongoose.model('task',taskSchema);
module.exports=Task;