import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/v1/MyAi/Promt";

function Chat() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "You", text: message };
    const updatedChats = [...chats, userMsg];
    setChats(updatedChats);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(API_URL, {
        prompt: message,
      });

      const aiReply =
        res.data?.reply ||
        res.data?.response ||
        res.data?.message ||
        "No response from AI";

      setChats([...updatedChats, { role: "AI", text: aiReply }]);
    } catch (error) {
      console.error("API Error:", error);
      setChats([
        ...updatedChats,
        { role: "AI", text: "❌ Server Error" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">🤖 My AI Assistant</div>

      <div className="chat-body">
        {chats.map((chat, index) => (
          <div
            key={index}
            className={`chat-msg ${
              chat.role === "You" ? "user" : "ai"
            }`}
          >
            <b>{chat.role}:</b> {chat.text}
          </div>
        ))}

        {loading && <p className="typing">AI typing...</p>}
      </div>

      <div className="chat-input">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;
