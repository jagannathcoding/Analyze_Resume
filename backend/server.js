const express = require("express");
const multer = require("multer");
const cors = require("cors");
const pdfParse = require("pdf-parse");
const { GoogleGenerativeAI } = require("@google/generative-ai");
//require("dotenv").config();
//require("dotenv").config({ path: "../.env" });

const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

//const __dirname = path.resolve();


console.log("GEMINI KEY LOADED:", !!process.env.GEMINI_API_KEY);
console.log("PORT LOADED:", process.env.PORT);

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const PROMPT = `
You are an expert ATS resume analyzer and senior tech recruiter with 15+ years experience.
Analyze the resume and return ONLY valid JSON (no markdown fences, no extra text).

Required JSON structure:
{
  "overall_score": <0-100>,
  "ats_score": <0-100>,
  "candidate_name": "<name>",
  "current_level": "<Fresher|Junior|Mid|Senior>",
  "top_roles": ["<role1>", "<role2>", "<role3>"],
  "summary": "<2-3 sentence honest assessment>",
  "sections": {
    "experience": { "score": <0-100>, "feedback": "<specific feedback>" },
    "skills": { "score": <0-100>, "feedback": "<specific feedback>" },
    "education": { "score": <0-100>, "feedback": "<specific feedback>" },
    "projects": { "score": <0-100>, "feedback": "<specific feedback>" },
    "formatting": { "score": <0-100>, "feedback": "<specific feedback>" }
  },
  "strengths": ["<strength1>", "<strength2>", "<strength3>"],
  "weaknesses": ["<weakness1>", "<weakness2>", "<weakness3>"],
  "missing_keywords": ["<kw1>", "<kw2>", "<kw3>", "<kw4>", "<kw5>", "<kw6>"],
  "improvements": [
    { "priority": "High", "action": "<very specific improvement>" },
    { "priority": "High", "action": "<very specific improvement>" },
    { "priority": "Medium", "action": "<specific improvement>" },
    { "priority": "Medium", "action": "<specific improvement>" },
    { "priority": "Low", "action": "<improvement>" }
  ],
  "job_match": {
    "software_engineer": <0-100>,
    "frontend_developer": <0-100>,
    "backend_developer": <0-100>,
    "fullstack_developer": <0-100>,
    "data_engineer": <0-100>
  }
}

Be brutally honest. Score accurately, not generously.
Resume Text:
`;

app.post("/api/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let text = "";
    if (req.file.mimetype === "application/pdf") {
      const parsed = await pdfParse(req.file.buffer);
      text = parsed.text;
    } else {
      text = req.file.buffer.toString("utf-8");
    }

    if (text.trim().length < 50)
      return res.status(400).json({ error: "Could not extract enough text from the file" });

   // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
 
   const result = await model.generateContent(PROMPT + text);
    const raw = result.response.text().replace(/```json|```/g, "").trim();
    const analysis = JSON.parse(raw);

    res.json({ success: true, analysis });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/health", (_, res) => res.json({ status: "ok" }));



if(process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend","build", "index.html"));
  });
}


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));
