{\rtf1\ansi\deff0\nouicompat{\fonttbl{\f0\fnil\fcharset0 Calibri;}}
{\*\generator Riched20 10.0.19041}\viewkind4\uc1 
\pard\sa200\sl276\slmult1\f0\fs22\lang9 // language: JavaScript, file: server.js, runtime: Node 18+\par
const express = require("express");\par
const path = require("path");\par
\par
const app = express();\par
app.set("trust proxy", 1);\par
\par
// --- CONFIG ---\par
const WEBHOOK_LOGS = "";\par
const WEBHOOK_REGAB = "";\par
\par
// --- LOGGER ---\par
app.use((req, res, next) => \{\par
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;\par
  const ua = req.headers['user-agent'] || 'Unknown';\par
  console.log(`[HIT] IP: $\{ip\} | UA: $\{ua\} | Path: $\{req.path\}`);\par
  next();\par
\});\par
\par
// --- ROUTES ---\par
app.get("/", (req, res) => \{\par
  const ua = req.headers['user-agent'] || '';\par
  \par
  // 1. Block obvious bots and scanners\par
  const blockList = ['curl', 'wget', 'python', 'go-http', 'postman', 'scanner', 'crawler', 'spider', 'internet-measurement', 'bot'];\par
  if (blockList.some(bot => ua.toLowerCase().includes(bot))) \{\par
    return res.status(403).send("Not Found");\par
  \}\par
\par
  // 2. Block mobile devices and Linux (most inspectors use Linux or Mobile)\par
  if (!ua.includes("Windows NT") && !ua.includes("Macintosh")) \{\par
    return res.status(403).send("Not Found");\par
  \}\par
\par
  // 3. Block direct browser navigations (they send Sec-Fetch-Mode: navigate)\par
  // mshta does not send this header.\par
  if (req.headers['sec-fetch-mode'] === 'navigate') \{\par
     return res.status(403).send("Not Found");\par
  \}\par
\par
  // 4. Serve the file\par
  res.setHeader("Content-Type", "application/hta");\par
  res.setHeader("Content-Disposition", "attachment; filename=\\"TradeStatus.hta\\"");\par
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");\par
  res.sendFile(path.join(__dirname, "file.hta"));\par
\});\par
\par
// Route for the HTA to fetch the webhooks\par
app.get("/api/config", (req, res) => \{\par
  res.json(\{\par
    logs: WEBHOOK_LOGS,\par
    regab: WEBHOOK_REGAB\par
  \});\par
\});\par
\par
const PORT = process.env.PORT || 8080;\par
app.listen(PORT, "0.0.0.0", function() \{\par
  console.log("Server running on port " + PORT);\par
  console.log("Waiting for hits...");\par
\});\par
}
