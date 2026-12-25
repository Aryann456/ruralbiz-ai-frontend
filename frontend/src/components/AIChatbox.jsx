import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./AIChatbox.css";

const translations = {
  en: {
    title: "🌱 RuralBiz AI Assistant",
    welcome: "Ask me about your rural business idea!",
    placeholder: "Ask a business question...",
    thinking: "Thinking…",
    sending: "Sending...",
    send: "Send",
    close: "Close",
    open: "Ask AI",
    noResponse: "No response generated.",
    error: "Unable to connect to the AI assistant. Please try again.",
    aiLanguage: "English",
  },

  hi: {
    title: "🌱 RuralBiz AI सहायक",
    welcome: "अपने ग्रामीण व्यवसाय के विचार के बारे में मुझसे पूछें!",
    placeholder: "व्यवसाय से जुड़ा सवाल पूछें...",
    thinking: "सोच रहा हूँ…",
    sending: "भेजा जा रहा है...",
    send: "भेजें",
    close: "बंद करें",
    open: "AI से पूछें",
    noResponse: "कोई उत्तर नहीं मिला।",
    error: "AI सहायक से जुड़ने में समस्या हुई। कृपया फिर प्रयास करें।",
    aiLanguage: "Hindi",
  },

  gu: {
    title: "🌱 RuralBiz AI સહાયક",
    welcome: "તમારા ગ્રામીણ વ્યવસાયના વિચાર વિશે મને પૂછો!",
    placeholder: "વ્યવસાય વિશે પ્રશ્ન પૂછો...",
    thinking: "વિચારી રહ્યું છે…",
    sending: "મોકલી રહ્યું છે...",
    send: "મોકલો",
    close: "બંધ કરો",
    open: "AI ને પૂછો",
    noResponse: "કોઈ જવાબ મળ્યો નથી.",
    error: "AI સહાયક સાથે જોડાવામાં સમસ્યા આવી. કૃપા કરીને ફરી પ્રયાસ કરો.",
    aiLanguage: "Gujarati",
  },
};

export default function AIChatbox() {
  const { language } = useLanguage();

  const lang = String(language).toLowerCase().split("-")[0];
  const t = translations[lang] || translations.en;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([]);

  async function sendMessage(event) {
    event.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    setMessages((old) => [
      ...old,
      { role: "user", text: question },
    ]);

    setInput("");
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!apiUrl) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
  message: question,
  language: lang,
}),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages((old) => [
        ...old,
        {
          role: "ai",
          text: data.reply || t.noResponse,
        },
      ]);
    } catch (error) {
      console.error("Chat request failed:", error);

      setMessages((old) => [
        ...old,
        {
          role: "ai",
          text: t.error,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rb-chat">
      {open && (
        <section className="rb-chat-panel">
          <header>{t.title}</header>

          <div className="rb-chat-messages">
            <div
              className="rb-bubble ai"
              style={{ whiteSpace: "pre-wrap" }}
            >
              {t.welcome}
            </div>

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`rb-bubble ${msg.role}`}
                style={{ whiteSpace: "pre-wrap" }}
              >
                {msg.text}
              </div>
            ))}

            {loading && <small>{t.thinking}</small>}
          </div>

          <form onSubmit={sendMessage}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              maxLength={2000}
              aria-label={t.placeholder}
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
            >
              {loading ? t.sending : t.send}
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="rb-chat-toggle"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
      >
        {open ? t.close : t.open}
      </button>
    </div>
  );
}