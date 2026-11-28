import React, { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { askParishGuide, isGroqConfigured } from "../services/groqChat";

const QUICK_PROMPTS = [
  {
    en: "Sunday Mass timings?",
    ta: "ஞாயிறு திருப்பலி நேரங்கள் என்ன?",
  },
  {
    en: "Which Anbiyam covers Kalathiyappa St?",
    ta: "காளத்தியப்பா தெரு எந்த அன்பியத்தில் உள்ளது?",
  },
  {
    en: "196th Annual Feast schedule",
    ta: "196-ஆம் ஆண்டு பெருவிழா அட்டவணை",
  },
  {
    en: "Who are the Parish Priest & Council leaders?",
    ta: "பங்குத்தந்தை மற்றும் பேரவை நிர்வாகிகள் யார்?",
  },
];

// Safe inline formatting for **bold** segments without raw HTML injection
function renderInlineFormatting(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function FormattedMessage({ content }) {
  const lines = content.split("\n");
  return (
    <div className="parish-chat-formatted">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={i} className="parish-chat-spacer" aria-hidden="true" />;
        }
        // Skip raw markdown table divider rows like | --- | --- |
        if (/^\|?[\s:-]+\|[\s|:-]*$/.test(trimmed)) {
          return null;
        }
        // Format markdown pipe rows cleanly without raw pipe characters
        if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
          const cells = trimmed
            .slice(1, -1)
            .split("|")
            .map((cell) => cell.trim())
            .filter(Boolean);
          if (cells.length === 0) return null;
          return (
            <div key={i} className="parish-chat-bullet">
              <span className="parish-chat-dot" aria-hidden="true">•</span>
              <span>{renderInlineFormatting(cells.join(" — "))}</span>
            </div>
          );
        }
        if (/^[-•*]\s+/.test(trimmed)) {
          return (
            <div key={i} className="parish-chat-bullet">
              <span className="parish-chat-dot" aria-hidden="true">•</span>
              <span>{renderInlineFormatting(trimmed.replace(/^[-•*]\s+/, ""))}</span>
            </div>
          );
        }
        return (
          <p key={i} className="parish-chat-line">
            {renderInlineFormatting(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

const ParishChatbot = () => {
  const { lang, t } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState("");

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const msgCounterRef = useRef(0);
  const keyConfigured = isGroqConfigured();

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 140);
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const sendMessage = async (textOverride) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: `user-${++msgCounterRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (textOverride === undefined) setInput("");
    setErrorBanner("");
    setIsLoading(true);

    try {
      const reply = await askParishGuide(nextMessages);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${++msgCounterRef.current}`,
          role: "assistant",
          content: reply,
        },
      ]);
    } catch (err) {
      if (err?.code === "GROQ_API_KEY_MISSING") {
        setErrorBanner(
          t(
            "Please add your Groq API key to VITE_GROQ_API_KEY in the .env file and restart the dev server.",
            "தயவுசெய்து .env கோப்பில் VITE_GROQ_API_KEY மதிப்பைச் சேர்த்து, சேவையகத்தை மறுதொடக்கம் செய்யவும்."
          )
        );
      } else {
        setErrorBanner(
          t(
            `Unable to reach St. Andrew's Parish Guide right now (${err?.message || "network error"}).`,
            `இப்போது பதிலளிக்க முடியவில்லை (${err?.message || "இணைப்புப் பிழை"}).`
          )
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleReset = () => {
    setMessages([]);
    setErrorBanner("");
    inputRef.current?.focus();
  };

  const welcomeText = t(
    "Peace be with you. I am St. Andrew's Parish Guide. Ask me about Mass timings, our 24 Anbiyams and streets, parish history since 1830, clergy, council members, ministries, schools, the 196th Annual Feast, or prayers.",
    "இறைவனின் சமாதானம் உம்மோடு இருப்பதாக. நான் புனித அந்திரேயா பங்கு உதவியாளர். திருப்பலி நேரங்கள், 24 அன்பியங்கள் மற்றும் தெருக்கள், 1830 வரலாறு, பங்குத்தந்தை & பேரவை, அமைப்புகள், பள்ளி, கன்னியர் மடம், 196-ஆம் பெருவிழா அல்லது செபங்கள் குறித்து கேளுங்கள்."
  );

  return (
    <div className="parish-chatbot-root">
      {/* Chat Window */}
      {isOpen && (
        <section
          className={`parish-chat-window${isExpanded ? " expanded" : ""}`}
          role="dialog"
          aria-modal="false"
          aria-label={t("St. Andrew's Parish Guide Chat", "புனித அந்திரேயா பங்கு உதவியாளர்")}
        >
          {/* Warm Editorial Parish Header */}
          <header className="parish-chat-header">
            <div className="parish-chat-brand">
              <div className="parish-chat-avatar-wrap">
                <img
                  src="/assets/images/church-logo.jpg"
                  alt=""
                  className="parish-chat-avatar"
                />
              </div>

              <div className="parish-chat-brand-text">
                <h2 className={`parish-chat-title${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("St. Andrew's Parish Guide", "புனித அந்திரேயா பங்கு உதவியாளர்")}
                </h2>
                <span className={`parish-chat-subtitle${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("Choolai Parish Desk • Est. 1830", "சூளை பங்குத் தகவல் • 1830")}
                </span>
              </div>
            </div>

            <div className="parish-chat-header-actions">
              {messages.length > 0 && (
                <button
                  type="button"
                  className="parish-chat-icon-btn"
                  onClick={handleReset}
                  title={t("New conversation", "புதிய உரையாடல்")}
                  aria-label={t("New conversation", "புதிய உரையாடல்")}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="parish-chat-icon-btn parish-chat-expand-btn"
                onClick={() => setIsExpanded((prev) => !prev)}
                title={
                  isExpanded
                    ? t("Compact size", "சிறிய அளவு")
                    : t("Expand chat", "உரையாடலை விரிவாக்கு")
                }
                aria-label={
                  isExpanded
                    ? t("Compact chat window", "சிறிய அளவு")
                    : t("Expand chat window", "உரையாடலை விரிவாக்கு")
                }
              >
                {isExpanded ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="parish-chat-icon-btn"
                onClick={() => setIsOpen(false)}
                title={t("Close chat", "மூடு")}
                aria-label={t("Close chat", "மூடு")}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Spacious Scrollable Chat Space */}
          <div className="parish-chat-messages">
            <div className="parish-chat-row parish-chat-row--ai">
              <img
                src="/assets/images/church-logo.jpg"
                alt=""
                className="parish-chat-msg-avatar"
                aria-hidden="true"
              />
              <div className="parish-chat-bubble parish-chat-bubble--ai">
                <span className="parish-chat-sender-label">
                  {t("Parish Guide", "பங்கு உதவியாளர்")}
                </span>
                <p className={`parish-chat-line${lang === "ta" ? " tamil-text" : ""}`}>
                  {welcomeText}
                </p>
              </div>
            </div>

            {messages.length === 0 && (
              <div className="parish-chat-quick-wrap">
                <span className={`parish-chat-quick-label${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("Suggested questions", "கேட்கக்கூடிய கேள்விகள்")}
                </span>
                <div className="parish-chat-quick-chips">
                  {QUICK_PROMPTS.map((q) => {
                    const text = lang === "ta" ? q.ta : q.en;
                    return (
                      <button
                        key={q.en}
                        type="button"
                        className={`parish-chat-quick-chip${lang === "ta" ? " tamil-text" : ""}`}
                        onClick={() => sendMessage(text)}
                      >
                        {text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`parish-chat-row ${isUser ? "parish-chat-row--user" : "parish-chat-row--ai"}`}
                >
                  {!isUser && (
                    <img
                      src="/assets/images/church-logo.jpg"
                      alt=""
                      className="parish-chat-msg-avatar"
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`parish-chat-bubble ${
                      isUser ? "parish-chat-bubble--user" : "parish-chat-bubble--ai"
                    }${lang === "ta" ? " tamil-text" : ""}`}
                  >
                    <span className="parish-chat-sender-label">
                      {isUser ? t("You", "நீங்கள்") : t("Parish Guide", "பங்கு உதவியாளர்")}
                    </span>
                    {isUser ? (
                      <p className="parish-chat-line">{msg.content}</p>
                    ) : (
                      <FormattedMessage content={msg.content} />
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="parish-chat-row parish-chat-row--ai" aria-live="polite">
                <img
                  src="/assets/images/church-logo.jpg"
                  alt=""
                  className="parish-chat-msg-avatar"
                  aria-hidden="true"
                />
                <div className="parish-chat-bubble parish-chat-bubble--ai parish-chat-typing">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}

            {!keyConfigured && !errorBanner && messages.length === 0 && (
              <div className={`parish-chat-notice${lang === "ta" ? " tamil-text" : ""}`}>
                {t(
                  "Note: Add your Groq API key to VITE_GROQ_API_KEY in .env to enable live AI replies.",
                  "குறிப்பு: AI பதில்களுக்கு .env கோப்பில் VITE_GROQ_API_KEY மதிப்பைச் சேர்க்கவும்."
                )}
              </div>
            )}

            {errorBanner && (
              <div className={`parish-chat-error${lang === "ta" ? " tamil-text" : ""}`} role="alert">
                {errorBanner}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            className="parish-chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              className={`parish-chat-input${lang === "ta" ? " tamil-text" : ""}`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t(
                "Ask about St. Andrew's Church...",
                "புனித அந்திரேயா திருச்சபை குறித்து கேளுங்கள்..."
              )}
              aria-label={t("Message St. Andrew's Parish Guide", "செய்தியை உள்ளிடவும்")}
            />
            <button
              type="submit"
              className="parish-chat-send-btn"
              disabled={!input.trim() || isLoading}
              aria-label={t("Send message", "அனுப்பு")}
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Clean Parish Launcher Button */}
      <button
        type="button"
        className={`parish-chat-launcher${isOpen ? " open" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? t("Close Parish Guide", "பங்கு உதவியாளரை மூடு")
            : t("Open St. Andrew's Parish Guide", "புனித அந்திரேயா பங்கு உதவியாளரைத் திற")
        }
      >
        <span className="parish-chat-launcher-logo-ring">
          <img
            src="/assets/images/church-logo.jpg"
            alt=""
            className="parish-chat-launcher-logo"
          />
        </span>
        <span className="parish-chat-launcher-text">
          <strong className={lang === "ta" ? "tamil-text" : undefined}>
            {t("Parish Guide", "பங்கு உதவியாளர்")}
          </strong>
          <small className={lang === "ta" ? "tamil-text" : undefined}>
            {t("Ask about our church", "பங்கு குறித்து கேட்க")}
          </small>
        </span>
        <span className="parish-chat-launcher-icon" aria-hidden="true">
          {isOpen ? <X size={17} /> : <MessageCircle size={17} />}
        </span>
      </button>
    </div>
  );
};

export default ParishChatbot;
