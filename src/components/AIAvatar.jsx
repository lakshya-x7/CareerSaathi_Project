import { useState } from "react";
import "./AIAvatar.css";

function AIAvatar() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! I'm Saathi 👋 Welcome to CareerSaathi. How can I help you with your career journey?"
    }
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const getReply = (question) => {
    const text = question.toLowerCase();

    if (text.includes("career") && text.includes("choose")) {
      return "Don't worry 😊 We'll help you choose a career step by step. We'll look at your interests, skills, strengths and work preferences before suggesting suitable career paths.";
    }

    if (text.includes("cyber")) {
      return "If you're interested in Cybersecurity 🔐, we can explore your current skills and then create a personalized roadmap covering networking, Linux, security fundamentals, projects and internships.";
    }

    if (text.includes("bca")) {
      return "BCA can lead to several paths including software development, web development, data analytics, cloud and cybersecurity. Your interests and skills can help us narrow it down.";
    }

    if (text.includes("roadmap")) {
      return "Absolutely! 🗺️ Once you choose a career, I'll help break it into manageable stages with skills, projects and milestones.";
    }

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey")
    ) {
      return "Hey! 👋 Great to see you. Tell me what you're confused about and we'll figure it out together.";
    }

    return "That's a great question! 🤔 Tell me a little more about your interests, current studies or the career you're considering, and I'll guide you step by step.";
  };

  const sendMessage = () => {
    const trimmed = input.trim();

    if (!trimmed || isTyping) return;

    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: trimmed
      }
    ]);

    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          sender: "ai",
          text: getReply(trimmed)
        }
      ]);

      setIsTyping(false);
    }, 1000);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="saathi-container">

      {/* Avatar */}
      <div
        className={`saathi-avatar ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="avatar-glow"></div>

        <div className="avatar-head">

          <div className="avatar-eyes">
            <span></span>
            <span></span>
          </div>

          <div className="avatar-smile"></div>

        </div>

        <div className="avatar-hand">👋</div>
      </div>

      {/* Small greeting */}
      {!isOpen && (
        <div className="saathi-preview">
          <div className="online-dot"></div>

          <div>
            <strong>Saathi AI</strong>
            <p>Need career guidance? 👋</p>
          </div>
        </div>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="saathi-chat">

          <div className="chat-header">
            <div className="header-avatar">
              ✦
            </div>

            <div>
              <strong>Saathi AI</strong>
              <span>
                <i></i> Online
              </span>
            </div>

            <button
              className="close-chat"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="chat-messages">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`message ${
                  message.sender === "user"
                    ? "user-message"
                    : "ai-message"
                }`}
              >
                {message.text}
              </div>
            ))}

            {isTyping && (
              <div className="message ai-message typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

          </div>

          <div className="quick-actions">
            <button
              onClick={() => {
                setInput("How do I choose my career?");
              }}
            >
              🎯 Choose a career
            </button>

            <button
              onClick={() => {
                setInput("Create my roadmap");
              }}
            >
              🗺️ Roadmap
            </button>
          </div>

          <div className="chat-input">

            <input
              type="text"
              placeholder="Ask Saathi anything..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button onClick={sendMessage}>
              ➤
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default AIAvatar;