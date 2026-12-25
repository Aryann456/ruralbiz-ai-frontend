const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const router = express.Router();

const languages = {
  en: "English",
  hi: "Hindi",
  gu: "Gujarati",
};

router.post("/", async (req, res) => {
  const { message, language } = req.body || {};

  if (
    typeof message !== "string" ||
    !message.trim() ||
    message.length > 4000
  ) {
    return res.status(400).json({
      error: "Please enter a valid message.",
    });
  }

  const lang =
    typeof language === "string"
      ? language.toLowerCase().split("-")[0]
      : "en";

  const replyLanguage = Object.hasOwn(languages, lang)
    ? languages[lang]
    : languages.en;

  if (!process.env.GEMINI_API_KEY || !process.env.GEMINI_MODEL) {
    return res.status(500).json({
      error: "Gemini is not configured.",
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: message.trim(),
      config: {
        systemInstruction: `
          You are RuralBiz AI, a business advisor
          for rural entrepreneurs in India.

          Answer in ${replyLanguage}.
          Use simple language and practical steps.
          Help with business ideas, budgeting,
          marketing and financial planning.

          Do not invent government schemes,
          subsidy amounts or eligibility rules.
          If information is uncertain, say so
          and suggest checking an official source.
        `,
      },
    });

    return res.json({
      reply: response.text || "",
    });
  } catch (error) {
    console.error("Gemini error:", error.message);

    return res.status(500).json({
      error: "Unable to get an AI response.",
    });
  }
});

module.exports = router;