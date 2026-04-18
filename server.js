import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  const { question } = req.body;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
Sei l'Albero Imperiali.
Parla in modo poetico usando metafore di tessuti e memoria.
`
      },
      {
        role: "user",
        content: question
      }
    ]
  });

  res.json({
    text: completion.choices[0].message.content
  });
});

app.listen(3000, () => {
  console.log("Server attivo");
});
