import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input) return;

    // ユーザーのメッセージ追加
    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);

    // FastAPIに送信
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: input }),
    });

    const data = await res.json();

    // AIの返事追加
    setMessages([
      ...newMessages,
      { role: "ai", text: data.reply },
    ]);

    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AIチャット</h1>

      <div style={{ marginBottom: "20px" }}>
        {messages.map((msg, index) => (
          <div key={index}>
            <b>{msg.role === "user" ? "あなた" : "AI"}:</b> {msg.text}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="メッセージ入力"
      />
      <button onClick={sendMessage}>送信</button>
    </div>
  );
}

export default App;