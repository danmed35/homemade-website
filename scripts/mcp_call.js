#!/usr/bin/env node
const server = process.env.MCP_SERVER || 'https://mcp.figma.com/mcp';
const token = process.env.MCP_TOKEN;
if (!token) {
  console.error('Error: set MCP_TOKEN environment variable to your token.');
  process.exit(1);
}
const endpoint = `${server.replace(/\/$/, '')}/whoami`;

(async () => {
  try {
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    const body = await res.text();
    console.log('HTTP', res.status);
    console.log(body);
  } catch (err) {
    console.error('Request failed:', err);
    process.exit(2);
  }
})();
