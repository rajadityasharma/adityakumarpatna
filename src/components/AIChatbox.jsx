import React, { useState, useEffect, useRef } from "react";

const AIChatbox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your AI assistant 🤖", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // 🔥 SMART RESPONSE FUNCTION
  const getLocalResponse = (msg) => {
  const text = msg.toLowerCase();

  const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // 🔥 Greeting
  if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
    return random([
      "Hello 👋 How can I assist you today?",
      "Hi 😊 What can I help you with?",
      "Hey 👋 I'm here to help you!"
    ]);
  }

  // 🔥 About
  if (text.includes("about") || text.includes("company")) {
    return "I provide professional services like HR operations support, manpower assistance, and modern web development 💼";
  }

  // 🔥 Services
  if (text.includes("service")) {
    return `Here’s what I can help you with:

• HR Operations Support (attendance, payroll, records)
• Job Assistance & manpower support
• Website & Web App Development

Let me know what you need 😊`;
  }

  // 🔥 HR Operations
  if (
    text.includes("hr") ||
    text.includes("attendance") ||
    text.includes("payroll") ||
    text.includes("uan") ||
    text.includes("esic") ||
    text.includes("employee")
  ) {
    return `I can help you with HR-related tasks like:

• Attendance & daily records  
• ESIC registration & support  
• UAN activation  
• Payroll handling  
• Employee documentation  

Feel free to ask anything specific 📊`;
  }

  // 🔥 Job
  if (
    text.includes("job") ||
    text.includes("vacancy") ||
    text.includes("hiring") ||
    text.includes("work")
  ) {
    return random([
      "Yes 😊 I can help you with job opportunities. Just share your details.",
      "I assist in finding suitable job options 💼",
      "You can message me on WhatsApp 📲 to apply for jobs."
    ]);
  }

  // 🔥 Pricing
  if (
    text.includes("price") ||
    text.includes("cost") ||
    text.includes("charges") ||
    text.includes("fees")
  ) {
    return "Pricing depends on your requirement. You can message me on WhatsApp 📲 for exact details.";
  }

  // 🔥 Website / Dev
  if (
    text.includes("website") ||
    text.includes("web") ||
    text.includes("developer") ||
    text.includes("app") ||
    text.includes("software")
  ) {
    return `I build:

• Business websites  
• Portfolio websites  
• Custom web applications  

Using modern tech like React & Django 🚀`;
  }

  // 🔥 Availability
  if (
    text.includes("time") ||
    text.includes("available") ||
    text.includes("working hours")
  ) {
    return "I'm available during standard working hours. For quick response, you can message me on WhatsApp 📲";
  }

  // 🔥 Location
  if (
    text.includes("location") ||
    text.includes("address") ||
    text.includes("where")
  ) {
    return "I’m based in Rajasthan, India 🇮🇳. For exact details, feel free to message me.";
  }

  // 🔥 Contact
  if (
    text.includes("contact") ||
    text.includes("phone") ||
    text.includes("email")
  ) {
    return `You can reach me at:

📧 hrpowerbikaner@gmail.com  
📲 WhatsApp: 7488584509`;
  }

  // 🔥 Help
  if (
    text.includes("help") ||
    text.includes("support") ||
    text.includes("assist")
  ) {
    return "Sure 😊 Tell me your requirement, I’ll guide you step by step.";
  }

  // 🔥 Thanks
  if (text.includes("thanks") || text.includes("thank")) {
    return random([
      "You're welcome 😊",
      "Glad I could help!",
      "Anytime 😄 Feel free to ask more."
    ]);
  }

  // 🔥 Bye
  if (
    text.includes("bye") ||
    text.includes("goodbye") ||
    text.includes("see you")
  ) {
    return "Goodbye 👋 Have a great day!";
  }

  // 🔥 Default
  return `I’d be happy to help you 😊

For detailed assistance, you can message me on WhatsApp 📲 7488584509.
I’ll guide you properly.`;
};

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setIsTyping(true);

    // 🔥 Dynamic typing delay
    setTimeout(() => {
      const reply = getLocalResponse(input);

      const botMsg = { text: reply, sender: "bot" };
      setMessages((prev) => [...prev, botMsg]);

      setIsTyping(false);
    }, 600 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <div style={styles.fab} onClick={() => setIsOpen(!isOpen)}>
        💬
      </div>

      {/* Chatbox */}
      {isOpen && (
        <div style={styles.chatbox}>
          <div style={styles.header}>AI Assistant</div>

          <div style={styles.messages}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  ...styles.message,
                  alignSelf:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                  background:
                    msg.sender === "user" ? "#2563eb" : "#e5e7eb",
                  color: msg.sender === "user" ? "#fff" : "#000",
                }}
              >
                {msg.text}
              </div>
            ))}

            {isTyping && (
              <div style={styles.typing} className="typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={styles.inputArea}>
            <input
              type="text"
              placeholder="Type message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={styles.input}
            />
            <button onClick={handleSend} style={styles.button}>
              Send
            </button>
          </div>

          {/* 🔥 WhatsApp Button */}
          <a
            href="https://wa.me/917488584509"
            target="_blank"
            rel="noreferrer"
            style={styles.whatsapp}
          >
            Chat on WhatsApp 📲
          </a>
        </div>
      )}

      {/* Typing Animation */}
      <style>{`
        .typing span {
          height: 8px;
          width: 8px;
          margin: 0 2px;
          background: #555;
          border-radius: 50%;
          display: inline-block;
          animation: bounce 1.4s infinite;
        }

        .typing span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .typing span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `}</style>
    </>
  );
};

const styles = {
  fab: {
    position: "fixed",
    bottom: "150px",
    right: "20px",
    background: "#2563eb",
    color: "#fff",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    cursor: "pointer",
  },
  chatbox: {
    position: "fixed",
    bottom: "50px",
    right: "100px",
    width: "320px",
    height: "480px",
    background: "#fff",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    overflow: "hidden",
  },
  header: {
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  messages: {
    flex: 1,
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto",
  },
  message: {
    padding: "8px 12px",
    borderRadius: "10px",
    maxWidth: "75%",
    fontSize: "14px",
  },
  typing: {
    display: "flex",
    alignItems: "center",
  },
  inputArea: {
    display: "flex",
    borderTop: "1px solid #ddd",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  whatsapp: {
    textAlign: "center",
    padding: "10px",
    background: "#25D366",
    color: "#fff",
    textDecoration: "none",
    fontSize: "14px",
  },
};

export default AIChatbox;