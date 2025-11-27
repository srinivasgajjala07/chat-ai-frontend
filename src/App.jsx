import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./ui.css";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setLoading(true);

    try {
      // 🔥 Use Vercel environment variable
      const backendUrl = import.meta.env.VITE_BACKEND_URL;

      const res = await axios.post(backendUrl, {
        message: userMsg.text,
      });

      const botMsg = { role: "bot", text: res.data };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-header">✨ Nova AI – Ultra Chat</div>

      <div className="chat-body">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`bubble ${m.role === "user" ? "user" : "bot"}`}
          >
            {m.text}
          </div>
        ))}

        {loading && (
          <div className="bubble bot">
            <div className="typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        <div ref={scrollRef}></div>
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Send a message…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleEnter}
        />

        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}
