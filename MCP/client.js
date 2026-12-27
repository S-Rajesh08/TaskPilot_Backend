const {Client}=require("@modelcontextprotocol/sdk/client/index.js")
const { StdioClientTransport}=require("@modelcontextprotocol/sdk/client/stdio.js")
const path = require("node:path")

const client=new Client({
    name:"taskpilot",
    version:"1.0.0"
});

const transport=new StdioClientTransport({
    command:"node",
    args:[path.join(__dirname, "server.js")]
})

const connectClient = () => client.connect(transport)

module.exports={ client, connectClient }
