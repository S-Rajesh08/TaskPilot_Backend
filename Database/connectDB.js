const mongoose=require("mongoose")
const connectDB=async()=>{
await mongoose.connect(process.env.MONGODB)
return true;    
}
module.exports=connectDB