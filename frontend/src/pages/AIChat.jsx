import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function AIChat() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const askAI = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/chat",
        { message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReply(res.data.reply);
    } catch (error) {
      console.log(error);
    }
  };

  return (
     <div className="flex min-h-screen bg-slate-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="p-8">

        <h1 className="text-4xl font-bold mb-8">
          🤖 AI Financial Advisor
        </h1>

        <textarea
          className="border w-full p-4 rounded-lg"
          rows={5}
          placeholder="Ask anything..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={askAI}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Ask AI
        </button>

        {reply && (
          <div className="mt-8 bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">
              AI Response
            </h2>

            <p>{reply}</p>
          </div>
        )}

      </div>
      </div>
    </div>
  );
}

export default AIChat;