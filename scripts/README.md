Usage: call the MCP server with your token

Set environment variables and run the script.

PowerShell (Windows):

```powershell
$env:MCP_TOKEN = "<your-token-here>"
$env:MCP_SERVER = "https://mcp.figma.com/mcp" # optional
node scripts/mcp_call.js
```

Command Prompt (Windows):

```cmd
set MCP_TOKEN=<your-token-here>
set MCP_SERVER=https://mcp.figma.com/mcp
node scripts\mcp_call.js
```

Bash (WSL/git-bash/mac/linux):

```bash
export MCP_TOKEN="<your-token-here>"
export MCP_SERVER="https://mcp.figma.com/mcp"
node scripts/mcp_call.js
```

Notes:
- Do NOT hardcode tokens into repository files. Use environment variables.
- The script defaults to `https://mcp.figma.com/mcp` and calls the `/whoami` endpoint.
- If you prefer `curl`, use:

```bash
curl -H "Authorization: Bearer <your-token-here>" https://mcp.figma.com/mcp/whoami
```
