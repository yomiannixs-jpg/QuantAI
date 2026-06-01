"use client";

import { useState } from "react";

const modes = [
  "General AI Chat",
  "Research Assistant",
  "Education Engine",
  "SAT Practice",
  "ACT Practice",
  "GRE Practice",
  "GMAT Practice",
  "LSAT Practice",
  "MCAT Practice",
  "Olympiads",
  "AP Exams",
  "WAEC Practice",
  "JAMB Practice",
  "IGCSE Practice",
  "A-Level Practice",
  "Mathematics",
  "Pure Mathematics",
  "Applied Mathematics",
  "Statistics",
  "Finance",
  "Economics",
  "Physics",
  "Chemistry",
  "Engineering",
  "Computer Science",
  "Data Science",
  "AI & Machine Learning",
  "Practice Questions",
  "File Analysis",
  "Stock Analysis",
];

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function Dashboard() {
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("General AI Chat");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Welcome to Quant AI. Ask anything in mathematics, finance, science, engineering, economics, data analysis, research, coding, SAT, ACT, GRE, GMAT, LSAT, MCAT, AP, WAEC, JAMB, IGCSE, A-Level, Olympiads, or stock analysis.",
    },
  ]);

  async function sendMessage() {
    if (!message.trim()) return;

    const currentMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: currentMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

      const res = await fetch(`${apiUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
          mode: mode,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            data.response ||
            data.error ||
            "Backend responded, but no message was returned.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "Could not connect to backend. Make sure FastAPI is running and NEXT_PUBLIC_API_URL is correct.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white flex">
      <aside className="w-80 bg-gray-950 border-r border-gray-800 p-5">
        <h1 className="text-3xl font-bold mb-2">Quant AI</h1>

        <p className="text-gray-400 text-sm mb-6">
          One AI for quantitative learning, research, analysis, and exam prep.
        </p>

        <button
          onClick={() =>
            setMessages([
              {
                role: "assistant",
                text: "New chat started. Ask Quant AI anything.",
              },
            ])
          }
          className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl p-3 mb-6 font-semibold"
        >
          + New Chat
        </button>

        <p className="text-gray-400 text-sm mb-3">Mode</p>

        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white mb-6"
        >
          {modes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <div className="space-y-3 text-sm text-gray-400">
          <p>Core Engines:</p>
          <p>• AI Chat</p>
          <p>• Research Assistant</p>
          <p>• Math & Science Solver</p>
          <p>• Finance & Stock Analysis</p>
          <p>• Practice Question Generator</p>
          <p>• Education Engine</p>
          <p>• SAT, ACT, GRE, GMAT</p>
          <p>• LSAT, MCAT, AP Exams</p>
          <p>• WAEC, JAMB, IGCSE, A-Level</p>
          <p>• File Intelligence</p>
        </div>
      </aside>

      <section className="flex-1 flex flex-col">
        <div className="border-b border-gray-800 p-5">
          <h2 className="text-2xl font-semibold">{mode}</h2>
          <p className="text-gray-400 text-sm">
            Connected to backend through NEXT_PUBLIC_API_URL
          </p>
        </div>

        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-4xl p-4 rounded-2xl ${
                msg.role === "user"
                  ? "bg-blue-700 ml-auto"
                  : "bg-gray-900 border border-gray-800"
              }`}
            >
              <p className="text-sm text-gray-300 mb-2">
                {msg.role === "user" ? "You" : "Quant AI"}
              </p>

              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
            </div>
          ))}

          {loading && (
            <div className="max-w-4xl p-4 rounded-2xl bg-gray-900 border border-gray-800">
              <p className="text-sm text-gray-300 mb-2">Quant AI</p>
              <p>Thinking...</p>
            </div>
          )}
        </div>

        <div className="border-t border-gray-800 p-5">
          <div className="flex gap-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask Quant AI anything..."
              className="flex-1 bg-gray-900 border border-gray-700 rounded-2xl p-4 text-white min-h-[90px]"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded-2xl px-8 font-semibold"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
