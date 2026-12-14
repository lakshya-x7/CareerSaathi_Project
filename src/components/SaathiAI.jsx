import {
  useMemo,
  useState,
  useEffect,
  useRef
} from "react";

import { useNavigate } from "react-router-dom";

import "./SaathiAI.css";

function SaathiAI() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      type: "ai",
      text: "Hi! I'm Saathi 👋 I'm your personal career companion. Ask me anything about your career journey.",
    },
  ]);
  const messagesRef = useRef(null);

useEffect(() => {
  const container = messagesRef.current;

  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}, [chat]);

  const profile = useMemo(() => {
    try {
      return (
        JSON.parse(
          localStorage.getItem("careerSaathiProfile")
        ) || {}
      );
    } catch {
      return {};
    }
  }, []);

  const selectedCareer =
    localStorage.getItem("careerSaathiSelectedCareer") ||
    "Software Developer";

  const userName =
    profile.name ||
    profile.fullName ||
    "Explorer";

  // --------------------------------
  // RESPONSE ENGINE
  // --------------------------------

  const generateResponse = (question) => {
    const q = question.toLowerCase();

    if (
      q.includes("cyber") ||
      q.includes("security")
    ) {
      return `Since you're exploring ${selectedCareer}, start with networking fundamentals, Linux, cybersecurity basics, and practical tools. Then move toward hands-on labs and projects. 🛡️`;
    }

    if (
      q.includes("internship") ||
      q.includes("job")
    ) {
      return "For an internship, build 2–3 practical projects, prepare a strong resume, improve your LinkedIn/GitHub profile, and start applying consistently. 🚀";
    }

    if (
      q.includes("learn") ||
      q.includes("study")
    ) {
      return `For ${selectedCareer}, don't try to learn everything at once. Follow your roadmap step-by-step and build a small project after every major skill. 📚`;
    }

    if (
      q.includes("career") ||
      q.includes("suit") ||
      q.includes("future")
    ) {
      return `Based on your CareerSaathi journey, ${selectedCareer} is one of your strongest directions. Explore its skills, education path, roles and roadmap before making your final decision. 🎯`;
    }

    if (
      q.includes("roadmap") ||
      q.includes("plan")
    ) {
      return `I've got you, ${userName}! 🚀 Open your roadmap and complete the milestones one by one. Your progress will be tracked automatically.`;
    }

    if (
      q.includes("hello") ||
      q.includes("hi") ||
      q.includes("hey")
    ) {
      return `Hey ${userName}! 👋 What would you like to explore — careers, skills, internships or your roadmap?`;
    }

    if (q.includes("thank")) {
      return "You're welcome! 😄 I'm always here to help with your career journey.";
    }

    return `That's a great question, ${userName}. For your ${selectedCareer} journey, I'd recommend checking your Career Details and Roadmap first. You can ask me about skills, internships, projects or career planning. 💡`;
  };

  // --------------------------------
  // SEND
  // --------------------------------

  const sendMessage = (customText = "") => {
    const text = customText || message.trim();

    if (!text) return;

    setChat((previous) => [
      ...previous,
      {
        type: "user",
        text,
      },
      {
        type: "ai",
        text: generateResponse(text),
      },
    ]);

    setMessage("");
  };

  const quickQuestions = [
    "What should I learn first?",
    "How can I get an internship?",
    "Which career suits me?",
    "Create my roadmap",
  ];

  return (
    <section className="ss-wrapper">

      {/* =========================
          HEADER
      ========================== */}

      <div className="ss-header">

        <div>
          <div className="ss-label">
            AI CAREER COMPANION
          </div>

          <h2>
            Meet <span>Saathi</span> 🤖
          </h2>

          <p>
            Your personal AI companion for career
            decisions, skills and future planning.
          </p>
        </div>

        <div className="ss-online">
          <i></i>
          Online
        </div>

      </div>


      {/* =========================
          MAIN CARD
      ========================== */}

      <div className="ss-card">

        {/* LEFT */}

        <aside className="ss-profile">

          <div className="ss-avatar">
            <span>✦</span>
          </div>

          <h3>Saathi</h3>

          <p>AI Career Companion</p>

          <div className="ss-focus">

            <small>CURRENT FOCUS</small>

            <strong>
              {selectedCareer}
            </strong>

          </div>

        </aside>


        {/* RIGHT CHAT */}

        <div className="ss-chat">

          {/* MESSAGES */}

          <div
  className="ss-messages"
  ref={messagesRef}
  role="log"
  aria-live="polite"
>

            {chat.map((item, index) => (

              <div
                key={index}
                className={
                  item.type === "user"
                    ? "ss-row ss-row-user"
                    : "ss-row ss-row-ai"
                }
              >

                {item.type === "ai" && (
                  <div className="ss-small-avatar">
                    ✦
                  </div>
                )}

                <div
                  className={
                    item.type === "user"
                      ? "ss-bubble ss-bubble-user"
                      : "ss-bubble ss-bubble-ai"
                  }
                >
                  {item.text}
                </div>

              </div>

            ))}

          </div>


          {/* QUICK QUESTIONS */}

          <div className="ss-quick">

            {quickQuestions.map((question) => (

              <button
                key={question}
                onClick={() =>
                  sendMessage(question)
                }
              >
                {question}
              </button>

            ))}

          </div>


          {/* INPUT */}

          <div className="ss-input-area">

            <input
              value={message}
              placeholder="Ask Saathi anything..."
              onChange={(e) =>
                setMessage(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />

            <button
              onClick={() => sendMessage()}
              aria-label="Send message"
            >
              ➤
            </button>

          </div>

        </div>

      </div>


      {/* =========================
          ACTIONS
      ========================== */}

      <div className="ss-actions">

        <button
          onClick={() =>
            navigate("/careers")
          }
        >
          🎯 Explore Careers
        </button>

        <button
          onClick={() =>
            navigate(
              `/roadmap?career=${encodeURIComponent(
                selectedCareer
              )}`
            )
          }
        >
          🗺️ Open My Roadmap
        </button>

        <button
          onClick={() =>
            navigate("/assessment")
          }
        >
          🧠 Retake Assessment
        </button>

      </div>

    </section>
  );
}

export default SaathiAI;