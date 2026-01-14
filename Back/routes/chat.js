import express from "express";
import Groq from "groq-sdk"
import Chat from "../models/Chat.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });


router.post("/", async (req, res) => {
  const { message, chatId } = req.body;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: message }],
    });

    const reply = response.choices[0].message.content;

    // Save to DB
    let chat = await Chat.findById(chatId);
    if (!chat) {
      chat = new Chat({ name: "New Chat", messages: [] });
    }
    chat.messages.push({ role: "user", content: message });
    chat.messages.push({ role: "assistant", content: reply });
    chat.updatedAt = Date.now();
    await chat.save();

    res.json({ reply, chat });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const chats = await Chat.find().sort({ updatedAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;