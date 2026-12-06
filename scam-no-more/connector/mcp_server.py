"""Scam Shield MCP connector (stdio). Exposes one tool, check_scam, that calls the backend.
Register it in an MCP client as: python3 /path/to/mcp_server.py
Set SCAM_SHIELD_URL if the backend isn't on localhost:8080."""
import json, os, sys, urllib.request

BACKEND = os.environ.get("SCAM_SHIELD_URL", "http://localhost:8080")
TOOL = {
    "name": "check_scam",
    "description": "Assess text for scam signs (phishing, fake offers, social engineering) and explain the red flags.",
    "inputSchema": {"type": "object", "properties": {"text": {"type": "string"}}, "required": ["text"]},
}

def analyze(text):
    req = urllib.request.Request(BACKEND + "/api/analyze", data=json.dumps({"message": text}).encode(),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=160) as r:
        return json.load(r)

def send(msg):
    sys.stdout.write(json.dumps(msg) + "\n"); sys.stdout.flush()

for line in sys.stdin:
    if not line.strip():
        continue
    m = json.loads(line)
    mid, method = m.get("id"), m.get("method")
    if mid is None:  # notifications need no reply
        continue
    if method == "initialize":
        send({"jsonrpc": "2.0", "id": mid, "result": {
            "protocolVersion": "2024-11-05", "capabilities": {"tools": {}},
            "serverInfo": {"name": "scam-shield", "version": "0.1.0"}}})
    elif method == "tools/list":
        send({"jsonrpc": "2.0", "id": mid, "result": {"tools": [TOOL]}})
    elif method == "tools/call":
        text = m.get("params", {}).get("arguments", {}).get("text", "")
        try:
            result = {"content": [{"type": "text", "text": json.dumps(analyze(text), indent=2)}]}
        except Exception as e:
            result = {"content": [{"type": "text", "text": f"Scam Shield error: {type(e).__name__}"}], "isError": True}
        send({"jsonrpc": "2.0", "id": mid, "result": result})
    else:
        send({"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": "method not found"}})
