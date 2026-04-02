const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Store chat history (temporary)
let chatHistory = [];

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  chatHistory.push({ role: "user", content: message });

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "mixtral-8x7b-32768",
        messages: chatHistory,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const reply = response.data.choices[0].message.content;

    chatHistory.push({ role: "assistant", content: reply });

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ reply: "Error from AI 😢" });
  }
});

app.get("/history", (req, res) => {
  res.json(chatHistory);
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});