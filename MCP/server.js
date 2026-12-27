require("dotenv").config({ path: require("node:path").join(__dirname, "..", ".env") })
const {McpServer}=require("@modelcontextprotocol/sdk/server/mcp.js")
const {StdioServerTransport}=require("@modelcontextprotocol/sdk/server/stdio.js")
const {z}=require("zod")
const connectDB=require("../Database/connectDB")
const createtask=require("../Controllers/sample")

const server=new McpServer({
    name:"taskpilot",
    version:"1.0.0"
})




server.registerTool(
  "create_task",
  {
    description:"create a task for a user's email",
    inputSchema:{
      email:z.string().email(),
      name:z.string(),
      description:z.string(),
      category:z.string(),
      duedate:z.string(),
      duetime:z.string()
    }
  },
  async({email,name,description,category,duedate,duetime})=>{
    const result=await createtask.create_task(email,name,description,category,duedate,duetime)
    return {
      content:[
        {
          type:"text",
          text:JSON.stringify(result)
        }
      ]
    }
  }
);

server.registerTool(
  "update_task_status",{
    description:"update a user's task status",
    inputSchema:{
      email:z.string().email(),
      name:z.string(),
      status:z.string()
    }
  },
  async({email,name,status})=>{
    const result=await createtask.update_task_status(email,name,status)
    return {
      content:[
        {
          type:"text",
          text:JSON.stringify(result)
        }
      ]
    }

  }
);


server.registerTool(
  "change_category",
  {
    description:"change the category of a user's task",
    inputSchema:{
      email:z.string().email(),
      name:z.string(),
      category:z.string(),
    }
  },
  async({email,name,category})=>{
    const result=await createtask.change_category(email,name,category)
    return {
      content:[
        {
          type:"text",
          text:JSON.stringify(result)
        }
      ]
    }
  }
);

server.registerTool(
  "change_duedate",
  {
    description:"change a user's task due date",
    inputSchema:{
      email:z.string().email(),
      name:z.string(),
      duedate:z.string()
    }
  },
  async({email,name,duedate})=>{
    const result=await createtask.change_duedate(email,name,duedate)
    return {
      content:[
        {
          type:"text",
          text:JSON.stringify(result)
        }
      ]
    }
  }
)

const registerReadTool = (name, description, inputSchema, handler) => {
  server.registerTool(name, {description, inputSchema}, async(args) => ({
    content: [{type: "text", text: JSON.stringify(await handler(args))}]
  }))
}

registerReadTool("get_tasks_by_category", "retrieve a user's tasks in one category", {
  email: z.string().email(),
  category: z.string()
}, ({email, category}) => createtask.get_tasks_by_category(email, category))

registerReadTool("get_all_tasks", "retrieve all tasks for a user", {
  email: z.string().email()
}, ({email}) => createtask.get_all_tasks(email))

registerReadTool("get_categories", "list the categories available for a user", {
  email: z.string().email()
}, ({email}) => createtask.get_categories(email))

registerReadTool("delete_task", "delete one task for a user by its name", {
  email: z.string().email(),
  name: z.string()
}, ({email, name}) => createtask.delete_task(email, name))

registerReadTool("delete_tasks_by_category", "delete all tasks in one category for a user", {
  email: z.string().email(),
  category: z.string()
}, ({email, category}) => createtask.delete_tasks_by_category(email, category))

const start = async () => {
  try {
    await connectDB()
    console.error("MCP MongoDB connected")
    const transport=new StdioServerTransport()
    await server.connect(transport)
  } catch (error) {
    console.error("MCP startup failed:", error)
    process.exitCode = 1
  }
}

start()
