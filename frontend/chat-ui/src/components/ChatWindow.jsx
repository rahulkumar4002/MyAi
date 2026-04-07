import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import API from "../api/api";

function ChatWindow({ messages, onUpdateMessages }) {
  const [message, setMessage] = useState("");
  const [localMessages, setLocalMessages] = useState(messages);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLocalMessages(messages);
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", text: message };
    const updated = [...localMessages, userMsg];
    setLocalMessages(updated);
    onUpdateMessages(updated);
    setMessage("");
    setLoading(true);

    try {
      const res = await API.post("/MyAi/Promt", {
        prompt: userMsg.text,
      });

      const aiReply = res.data?.reply || "No response";

      const finalMsgs = [
        ...updated,
        { role: "ai", text: aiReply },
      ];

      setLocalMessages(finalMsgs);
      onUpdateMessages(finalMsgs);
    } catch (err) {
      const finalMsgs = [
        ...updated,
        { role: "ai", text: "❌ Server error" },
      ];
      setLocalMessages(finalMsgs);
      onUpdateMessages(finalMsgs);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-window">
      <div className="messages">
        {localMessages.map((msg, index) => (
          <div
            key={index}
            className={`msg ${msg.role === "user" ? "user-msg" : "ai-msg"}`}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {msg.text}
            </ReactMarkdown>
          </div>
        ))}

        {loading && <div className="typing">AI typing...</div>}
      </div>

      <div className="input-box">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Send a message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatWindow;
 