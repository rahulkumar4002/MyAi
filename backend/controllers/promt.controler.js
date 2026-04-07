import axios from "axios";
import {Promt} from "../model/promt.model.js";

/**
 * @desc    Send user prompt to Groq AI and return response
 * @route   POST /api/chat
 * @access  Private (JWT required)
 */
export const sendPromt = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.userId;

    // 1️⃣ Validate prompt
    if (!prompt || prompt.trim() === "") {
      return res.status(400).json({ message: "Prompt is required" });
    }

    // 2️⃣ Save user prompt to database
    await Promt.create({
      userId,
      role: "user",
      content: prompt,
    });

    // 3️⃣ Send prompt to Groq AI
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // 4️⃣ Extract AI reply
   const aiReply = response.data.choices[0].message.content
  .replace(/\*\*/g, "")   // remove **bold**
  .replace(/\n+/g, "\n"); // clean extra newlines

    // 5️⃣ Save AI response to database
    await Promt.create({
      userId,
      role: "assistant",
      content: aiReply,
    });

    // 6️⃣ Send response to frontend
    return res.status(200).json({
      success: true,
      reply: aiReply,
    });

  } catch (error) {
    console.error("Groq AI Error:", error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong with AI response",
    });
  }
};
