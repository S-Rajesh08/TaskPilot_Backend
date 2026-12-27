const express=require('express')
const router=express.Router()
const ai=require("../LLM/initialize")
const {getgemnitools}=require("../MCP/tools")
const { client } = require('../MCP/client')
router.post("/chat",async(req,res)=>{
    const msg=req.body
    try{
      const userPrompt=`User email: ${msg.email}\nUser request: ${msg.text}`
      const firstresponse=await ai.models.generateContent({
        model:process.env.GEMINI_MODEL,
        contents:[{
            role:"user",
            parts:[{text:userPrompt}]
        }],
        config:{
            tools:getgemnitools()
        }
      })
     const functionCall = firstresponse.functionCalls?.[0];
let mcpresult;
if (functionCall) {
  console.log("Tool:", functionCall.name);
  console.log("Arguments:", functionCall.args);

   mcpresult = await client.callTool({
    name: functionCall.name,
    arguments: functionCall.args,
  });

  // Continue with the function response...
} else {
  console.log("Text response:", firstresponse.text);
  return res.json({
        msg:firstresponse.text
      })
}
     const finalresponse=await ai.models.generateContent({
        model:process.env.GEMINI_MODEL,
        contents:[
            {
                role:"user",
                parts:[
                    {
                        text:userPrompt
                    }
                ]
            },
            firstresponse.candidates[0].content,
            {
                role:"user",
                parts:[{
                    functionResponse:{
                        name:functionCall.name,
                        response:{
                            result:mcpresult
                        }
                    }
                }]
            
            }
        ]
     })






      res.json({
        msg:finalresponse.text
      })
    }
    catch(err)
    {
        console.log(err);
        res.status(500).json({
            err:err,
            msg:"error"
        })
    }
})
module.exports=router
