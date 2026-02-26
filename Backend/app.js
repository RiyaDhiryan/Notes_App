const express = require('express')
const user = require('./userModel.js/user')
const app= express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const cors = require('cors');
app.use(cors());

app.get("/",(req,res)=>{
    res.send("Hello World");
})
app.post('/add',async(req,res)=>{
    try{
        const {title,description} = req.body;
        const newUser = await user.create({title,description});
        res.status(200).json({message:"Note added successfully"},);
    }   catch(err){
        res.status(500).json({message:"Error adding note",error:err.message});
    }           
})
app.get('/users',async(req,res)=>{
    try{
        const data = await user.find();
        res.status(200).json(data);
    }   catch(err){
        res.status(500).json({message:"Error Showing notes",error:err.message});
    }           
})
app.delete('/delete/:id',async(req,res)=>{
    try{
        const {id} = req.params;
        await user.findByIdAndDelete(id);
        res.status(200).json({message:"Note deleted successfully"});    
    }catch(err){
        res.status(500).json({message:"Something went wrong ",error:err.message});
    }
})
app.put('/edit/:id',async(req,res)=>{
    try{
        const {id} = req.params;
        const {title,description} = req.body;
        await user.findByIdAndUpdate(id,{title,description},{new:true});
        res.status(200).json({message:"Note updated successfully"});    
    }catch(err){
        res.status(500).json({message:"Something went wrong ",error:err.message});
    }
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})