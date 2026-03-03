#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerGeneratorTools, registerQueryTools, registerScaffoldTools, registerValidatorTools } from "./tools/index.js";

// Create MCP server
const server = new McpServer({
    name: "Payload CMS MCP",
    version: "0.1.0"
});

// Register all tools
registerGeneratorTools(server);
registerQueryTools(server);
registerScaffoldTools(server);
registerValidatorTools(server);

// Start stdio server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Payload MCP Server running on stdio");
}

main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});