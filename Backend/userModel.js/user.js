const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/notesApp").then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB",err);
});
const userSchema = mongoose.Schema({
    title:'String',
    description:'String'
})
module.exports = mongoose.model("User",userSchema)