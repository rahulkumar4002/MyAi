import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ChatWindow from "../components/ChatWindow.jsx";

function ChatLayout() {
  const navigate = useNavigate();

  // Load chats from localStorage or create default
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("mygpt-chats");
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: Date.now(),
        title: "New Chat",
        messages: [],
      },
    ];
  });

  const [activeChatId, setActiveChatId] = useState(() => {
    const saved = localStorage.getItem("mygpt-chats");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed[0]?.id;
    }
    return null;
  });

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) || chats[0];

  // Persist chats
  useEffect(() => {
    localStorage.setItem("mygpt-chats", JSON.stringify(chats));
    if (!activeChatId && chats.length > 0) {
      setActiveChatId(chats[0].id);
    }
  }, [chats, activeChatId]);

  // Create new chat
  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  // Delete chat
  const deleteChat = (id) => {
    const filtered = chats.filter((chat) => chat.id !== id);

    if (filtered.length === 0) {
      const freshChat = {
        id: Date.now(),
        title: "New Chat",
        messages: [],
      };
      setChats([freshChat]);
      setActiveChatId(freshChat.id);
    } else {
      setChats(filtered);
      setActiveChatId(filtered[0].id);
    }
  };

  // Update messages in active chat
  const updateMessages = (messages) => {
    const updated = chats.map((chat) => {
      if (chat.id === activeChat.id) {
        const title =
          chat.title === "New Chat" && messages.length > 0
            ? messages[0].text.slice(0, 25)
            : chat.title;

        return { ...chat, messages, title };
      }
      return chat;
    });

    setChats(updated);
  };

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (!activeChat) return null;

  return (
    <div className="chat-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>🧠 MyGPT</h3>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <button className="new-chat" onClick={createNewChat}>
          + New Chat
        </button>

        <div className="chat-history">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${
                chat.id === activeChat.id ? "active" : ""
              }`}
            >
              <span onClick={() => setActiveChatId(chat.id)}>
                {chat.title}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteChat(chat.id)}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <ChatWindow
        messages={activeChat.messages}
        onUpdateMessages={updateMessages}
      />
    </div>
  );
}

export default ChatLayout;
