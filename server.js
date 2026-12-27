require("dotenv").config();
const express=require("express")
const app=express()
app.use(express.json());
const chatroute=require("./Router/chatroutes")
const {connectClient}=require("./MCP/client")
const {toolsinitialize}=require("./MCP/tools")
const connectDB=require("./Database/connectDB")



const initialize=async()=>{
    await connectClient();
    await toolsinitialize();
    const response=await connectDB();
    if(response)
    {
        console.log("DataBase connected Successfully")
    }
    app.use(chatroute)
    
app.listen(process.env.PORT || 8000,()=>{
    console.log("Server is running at 8000")
})
}
initialize()

