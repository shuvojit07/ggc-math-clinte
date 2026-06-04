import { useEffect, useState, useRef } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);

  const userEmail = JSON.parse(localStorage.getItem("user"))?.email;

  const chatContainerRef = useRef(null);

  // AUTO SCROLL
  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTo({
          top: chatContainerRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    });
  };

  useEffect(() => {
    if (!userEmail) return;

    loadMessages();

    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, [userEmail]);

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat?.messages]);

  const loadMessages = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/my-contact-messages/${userEmail}`
      );

      setMessages(res.data);

      if (!selectedChat && res.data.length > 0) {
        setSelectedChat(res.data[0]);
      }

      if (selectedChat) {
        const updatedChat = res.data.find(
          (item) => item._id === selectedChat._id
        );
        if (updatedChat) {
          setSelectedChat(updatedChat);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const sendReply = async () => {
    if (!reply.trim() || !selectedChat) return;

    try {
      const res = await axios.post(
        `http://localhost:5000/contact-messages/student-reply/${selectedChat._id}`,
        { message: reply }
      );

      setSelectedChat(res.data);
      setReply("");

      loadMessages();
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to send message", "error");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 overflow-hidden">
      <div className="grid grid-cols-12 h-full">

        {/* SIDEBAR */}
        <div className="col-span-4 border-r flex flex-col h-full overflow-hidden">

          {/* HEADER */}
          <div className="p-5 bg-violet-600 text-white">
            <h2 className="text-xl font-bold">Messages</h2>
            <p className="text-sm">
              {messages.length} chats
            </p>
          </div>

          {/* CHAT LIST (SCROLL ENABLED) */}
          <div className="flex-1 overflow-y-auto min-h-0">
            {messages.map((chat) => (
              <div
                key={chat._id}
                onClick={() => setSelectedChat(chat)}
                className={`p-4 border-b cursor-pointer hover:bg-gray-100 ${
                  selectedChat?._id === chat._id
                    ? "bg-violet-50"
                    : ""
                }`}
              >
                <p className="font-semibold">Admin</p>
                <p className="text-xs text-gray-500 truncate">
                  {chat.email}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CHAT AREA */}
        <div className="col-span-8 flex flex-col h-full overflow-hidden">

          {/* HEADER */}
          <div className="p-4 border-b bg-white">
            <h2 className="font-bold">Admin Chat</h2>
            <p className="text-sm text-gray-500">
              {selectedChat?.email}
            </p>
          </div>

          {/* MESSAGES (SCROLL AREA) */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50"
          >
            {selectedChat?.messages?.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === "student"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[70%] ${
                    msg.sender === "student"
                      ? "bg-violet-600 text-white"
                      : "bg-white border"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))}

            {/* anchor */}
            <div />
          </div>

          {/* INPUT (FIXED BOTTOM) */}
          <div className="border-t bg-white p-3 flex gap-2">
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendReply()
              }
              className="flex-1 border rounded-xl px-4 py-2"
              placeholder="Type message..."
            />

            <button
              onClick={sendReply}
              className="bg-violet-600 text-white px-6 rounded-xl"
            >
              Send
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}