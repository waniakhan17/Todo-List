const express=require("express");
const Task=require("../model/task")

const router=express.Router();
router.post("/todo",async(req,res)=>{
    try{
        const task=req.body.task;
        const newTask=new Task({
            task
        });
        const saveTask=await newTask.save();
        res.status(201).json({message:"Task saved successfully",saveTask});

    }catch(err){
        res.status(500).json({message:"Error saving Task",error:err.message});
    }
})
router.get("/todo",async(req,res)=>{
    try{
        const getTask=await Task.find();
        res.status(200).json(getTask);
    }catch(err){
                res.status(500).json({message:"Error retriving Task",error:err.message});

    }
});

router.put("/todo/:id", async (req, res) => {
    try {
        const updatedTasks = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        if (!updatedTasks) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(updatedTasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


router.delete("/todo/:id",async(req,res)=>{
    try{
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted successfully" });
    }catch(err){
    res.status(500).json({ error: "Error deleting tasks" });
    }
});
module.exports=router;

