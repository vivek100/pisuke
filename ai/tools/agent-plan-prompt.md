You will prepare an agent integration plan using Mastra and MCP.

Return a JSON object with keys:
- summary: short overview of the plan
- agents: array of agents { name, role, tools?[] }
- subagents: array of agents { name, role, tools?[] }
- mcpTools: array of MCP tool names to integrate
- implementationNotes: concise notes that guide code generation (file layout, key APIs)

Use Mastra docs via MCP when generating details, but only output the structured plan.


