const {client}=require("./client")
let gemnitools=[];
const toolsinitialize=async()=>{
    const tools=await client.listTools();
     gemnitools=[
        {
            functionDeclarations:tools.tools.map(tool=>({
                name:tool.name,
                description:tool.description,
                parametersJsonSchema:tool.inputSchema
            }))
        }
    ]
}
const getgemnitools=()=>{
    return gemnitools
}
module.exports={getgemnitools,toolsinitialize}