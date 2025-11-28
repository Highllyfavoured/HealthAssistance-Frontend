"use client"

import { useState } from "react"
import "./MessageInput.css"

export default function MessageInput({ onSend, disabled }) {
  const [input, setInput] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim() && !disabled) {
      onSend(input)
      setInput("")
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !disabled) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <textarea
          className="message-input"
          placeholder="Ask me about health and wellness..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          rows="1"
        />
        <button type="submit" className="send-button" disabled={disabled || !input.trim()} aria-label="Send message">
          Send
        </button>
      </div>
    </form>
  )
}
