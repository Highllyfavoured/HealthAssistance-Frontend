"use client";

import { useState, useRef, useEffect } from "react";
import "./App.css";
import ChatMessage from "./components/ChatMessage";
import MessageInput from "./components/MessageInput";

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm HealthAssist, your health information companion. I can provide general health information, but remember to always consult healthcare professionals for medical concerns",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);

  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // FIX: create input state
  const [input, setInput] = useState("");

  // FIX: create session ID
  const sessionId = useRef(Date.now().toString()).current;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // FIX: Add user message in correct structure
    const userMessage = {
      id: Date.now(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("https://healthassistance-backend-production.up.railway.app/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: text }),
      });

      const data = await res.json();

      // FIX: assistant message structure
      const assistantMessage = {
        id: Date.now(),
        text: data.reply,
        sender: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: "Error: unable to reach server.",
          sender: "assistant",
          timestamp: new Date(),
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <img src="/WhatsApp Image 2025-10-07 at 02.48.57_5d47505b.jpg" alt="HealthAssist Logo" className="header-logo"/>
        <div className="header-text"> 
        <h1>HighlyFavoured HealthAssist</h1>
        <p>Your health information companion</p>
        </div>
      </header>

      <main className="chat-container">
        <div className="messages-wrapper">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {loading && (
            <div className="loading-indicator">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <footer className="disclaimer">
          <p>
            HealthAssist provides general health information only. Always consult licensed healthcare professionals for medical advice, diagnosis, or treatment. <em>Built by:</em> <b>Doctor Favour Olaosebikan (DVM)</b>
          </p>
        </footer>
      </main>

      {/* FIX: connect input box */}
      <MessageInput
        onSend={handleSendMessage}
        value={input}
        setValue={setInput}
        disabled={loading}
      />
    </div>
  );
}
