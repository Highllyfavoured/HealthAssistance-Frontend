import "./ChatMessage.css"
import ReactMarkdown from "react-markdown";

export default function ChatMessage({ message }) {
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className={`message-wrapper ${message.sender}`}>
      <div className={`message ${message.sender}`}>
        {/* format md text */}
        <ReactMarkdown>
          {message.text}
        </ReactMarkdown>
        <span className="timestamp">{formatTime(message.timestamp)}</span>
      </div>
    </div>
  )
}
