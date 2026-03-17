"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { KiteMark } from "./Logo";

interface Message { role: "user" | "assistant"; content: string; }

const STEPS = ["Add your work", "Tell your story", "Review structure", "Publish"];

const HINTS = [
  "I designed the onboarding flow for a fintech app",
  "I rebranded a B2B SaaS startup from scratch",
  "I built a motion system for a consumer app",
  "I led the redesign of an e-commerce checkout",
];

export default function IntakeScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [msgCount, setMsgCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Initial AI greeting
  useEffect(() => {
    setMessages([{
      role: "assistant",
      content: "Hey — I'm here to help you build a portfolio that actually shows how you think, not just what you shipped.\n\nStart by telling me about one project you're proud of. Doesn't need to be perfect — just describe it the way you'd tell a friend. What was it, and what was your role?",
    }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    resizeTextarea("");
    setLoading(true);

    const count = msgCount + 1;
    setMsgCount(count);
    setStep(Math.min(Math.floor(count / 3), 3));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages([...newMessages, { role: "assistant", content: data.reply }]);
      } else {
        setMessages([...newMessages, { role: "assistant", content: "Something went wrong. Please try again." }]);
      }
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "I'm having trouble connecting. Please try again." }]);
    }

    setLoading(false);
  }

  function handleKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function resizeTextarea(val: string) {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 160) + "px";
    }
  }

  function useHint(hint: string) {
    setInput(hint);
    textareaRef.current?.focus();
    setTimeout(() => resizeTextarea(hint), 0);
  }

  const progress = Math.min(msgCount * 10, 85);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      {/* Sidebar */}
      <div style={{ width: 300, flexShrink: 0, borderRight: "1px solid var(--border)", background: "var(--surface)", display: "flex", flexDirection: "column", padding: "32px 28px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 48 }}>
          <KiteMark size={16} />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500 }}>Folio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
          {STEPS.map((label, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 6, background: i === step ? "var(--surface2)" : "transparent" }}>
              <div style={{
                width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-mono)", fontSize: 10, flexShrink: 0,
                background: i === step ? "var(--accent)" : "transparent",
                border: `1px solid ${i < step ? "var(--text3)" : i === step ? "var(--accent)" : "var(--border2)"}`,
                color: i === step ? "#fff" : "var(--text3)",
              }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 13, color: i === step ? "var(--text)" : "var(--text3)", fontWeight: 500 }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 12, color: "var(--text3)", lineHeight: 1.6, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
          Your work stays private until you choose to publish.<br /><br />
          <span style={{ color: "var(--accent)" }}>Powered by Aerolab&apos;s design sensibility.</span>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Header */}
        <div style={{ padding: "24px 40px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 400 }}>Let&apos;s build your portfolio.</div>
            <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 2 }}>Start by telling me about a project you&apos;re proud of.</div>
          </div>
          <div style={{ width: 200, height: 2, background: "var(--border2)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", background: "var(--accent)", borderRadius: 2, width: `${progress}%`, transition: "width 0.5s ease" }} />
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: 40, display: "flex", flexDirection: "column", gap: 24 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: "flex", gap: 16, flexDirection: msg.role === "user" ? "row-reverse" : "row", alignSelf: msg.role === "user" ? "flex-end" : "flex-start", maxWidth: 680, animation: "fadeUp 0.3s ease both" }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
                background: msg.role === "assistant" ? "var(--accent)" : "var(--surface2)",
                border: msg.role === "user" ? "1px solid var(--border2)" : "none",
                fontFamily: msg.role === "assistant" ? "var(--font-display)" : "var(--font-mono)",
                fontStyle: msg.role === "assistant" ? "italic" : "normal",
                fontSize: msg.role === "assistant" ? 13 : 10,
                color: msg.role === "assistant" ? "#fff" : "var(--text2)",
              }}>
                {msg.role === "assistant" ? "F" : "You"}
              </div>
              <div style={{
                background: msg.role === "user" ? "var(--surface2)" : "var(--surface)",
                border: `1px solid ${msg.role === "user" ? "var(--border2)" : "var(--border)"}`,
                borderRadius: 12, padding: "16px 20px", fontSize: 14, lineHeight: 1.75, color: "var(--text)", maxWidth: 560,
              }}>
                {msg.content.split("\n\n").map((p, j) => (
                  <p key={j} style={{ marginTop: j > 0 ? 12 : 0 }}>{p}</p>
                ))}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ display: "flex", gap: 16, animation: "fadeUp 0.3s ease both" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 13, color: "#fff", flexShrink: 0 }}>F</div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 18px", display: "flex", gap: 4, alignItems: "center" }}>
                {[0, 0.2, 0.4].map((delay, i) => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text3)", animation: `typing 1.2s ease ${delay}s infinite` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Add work buttons */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: "0 40px 12px" }}>
          {[
            { label: "Upload files", action: () => {} },
            { label: "Paste a Behance / Dribbble URL", action: () => {} },
            { label: "Import from LinkedIn", action: () => {} },
          ].map((btn) => (
            <button key={btn.label} onClick={btn.action} style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 6, padding: "8px 16px", fontSize: 12, fontFamily: "var(--font-ui)", color: "var(--text2)", cursor: "pointer" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text3)", flexShrink: 0, display: "inline-block" }} />
              {btn.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: "16px 40px 24px", borderTop: "1px solid var(--border)", flexShrink: 0, background: "var(--bg)" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end", marginBottom: 12 }}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => { setInput(e.target.value); resizeTextarea(e.target.value); }}
              onKeyDown={handleKey}
              placeholder="Describe your project..."
              rows={1}
              style={{ flex: 1, background: "var(--surface)", border: "1px solid var(--border2)", borderRadius: 8, padding: "14px 18px", fontFamily: "var(--font-ui)", fontSize: 14, color: "var(--text)", resize: "none", outline: "none", minHeight: 52, maxHeight: 160, lineHeight: 1.6 }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              style={{ width: 44, height: 44, background: loading || !input.trim() ? "var(--border2)" : "var(--accent)", border: "none", borderRadius: 8, cursor: loading || !input.trim() ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {HINTS.map((hint) => (
              <button key={hint} onClick={() => useHint(hint)} style={{ fontSize: 12, color: "var(--text3)", border: "1px solid var(--border)", padding: "4px 12px", borderRadius: 20, cursor: "pointer", background: "transparent", fontFamily: "var(--font-ui)" }}>
                {hint}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
