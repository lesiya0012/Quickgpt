import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function ChatWindow() {
  const { chats, setChats, selectedChat, messages, setMessages, chatId, setChatId } = useAppContext();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);


  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    setError("");
    const text = input.trim();
    if (!text) return;
  const newMessages = [...messages, { role: "user", content: text }];
  setMessages(newMessages)
  
     if (selectedChat) {
      setChats(prev =>
        prev.map(c =>
          c.clientId === selectedChat.clientId || c._id === selectedChat._id
            ? {
                ...c,
                messages: newMessages,
                title: c.title === "New Chat" ? text.slice(0, 30) : c.title,
              }
            : c
        )
      );
    }


    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(chatId ? { message: text, chatId } : { message: text }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Request failed: ${res.status}`);
      }

      const data = await res.json();
      if (data?.chat?._id && !chatId) setChatId(data.chat._id);
      if (Array.isArray(data?.chat?.messages)) {
        setMessages(data.chat.messages);
       setChats(prev =>
          prev.map(c =>
            c._id === data.chat._id || c.clientId === selectedChat?.clientId
              ? { ...c, messages: data.chat.messages }
              : c
          )
        );
      } else {
        setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#121212] text-black dark:text-white">
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-300 dark:border-gray-800 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">Intelligent AI Assistant</h1>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {chatId ? `Chat ID: ${chatId}` : "New chat"}
            </div>
          </div>
        </header>

        {/* Messages */}
        <section className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 leading-relaxed
                  ${m.role === "user"
                    ? "bg-gradient-to-br from-purple-600 to-blue-500 text-white rounded-br-none shadow-lg"
                    : "bg-gray-200 dark:bg-gray-800 text-black dark:text-gray-200 border border-gray-300 dark:border-gray-700 rounded-bl-none"}
                `}
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="animate-pulse text-gray-600 dark:text-gray-400 text-sm">Thinking…</div>
            </div>
          )}

          <div ref={endRef} />
        </section>

        {/* Error */}
        {error && (
          <div className="px-4 pb-2 text-sm text-red-600 dark:text-red-400">Error: {error}</div>
        )}

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 border-t border-gray-300 dark:border-gray-800">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 disabled:opacity-50 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition-colors"
            >
              Send
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}