"use client";

import { useState } from "react";

export default function ChatPage() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);

    const sendMessage = async () => {
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ message: input }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.error || "Error");
                return;
            }

            setMessages([
                ...messages,
                { role: "user", content: input },
                { role: "assistant", content: data.reply },
            ]);

            setInput("");
        } catch (err) {
            console.error(err);
            alert("Something failed");
        }
    };



    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">AI Chat 💬</h1>

            <div className="mt-4 border p-3 h-80 overflow-y-auto">
                {messages.map((msg, i) => (
                    <p key={i}>
                        <b>{msg.role}:</b> {msg.content}
                    </p>
                ))}
            </div>

            <div className="mt-3">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            sendMessage();
                        }
                    }}
                    className="border p-2 w-2/3"
                    placeholder="Type message..."
                />

                <button
                    onClick={sendMessage}
                    className="bg-blue-500 text-white p-2 ml-2"
                >
                    Send
                </button>
            </div>
        </div>
    );
}