import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Trash2, Send, MessageCircle } from "lucide-react";

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/contact-messages");

      const sorted = [...res.data].sort((a, b) => {
        // unread first
        if (a.status === "unread" && b.status !== "unread") return -1;

        if (a.status !== "unread" && b.status === "unread") return 1;

        // latest message first
        const aTime = new Date(
          a.messages?.[a.messages.length - 1]?.createdAt || 0,
        ).getTime();

        const bTime = new Date(
          b.messages?.[b.messages.length - 1]?.createdAt || 0,
        ).getTime();

        return bTime - aTime;
      });

      setMessages(sorted);

      // keep selected chat synced
      if (selectedChat) {
        const updatedChat = sorted.find((m) => m._id === selectedChat._id);

        setSelectedChat(updatedChat);
      } else if (sorted.length > 0) {
        setSelectedChat(sorted[0]);
      }
    } catch (error) {
      console.error(error);

      Swal.fire("Error", "Failed to load messages", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async () => {
    if (!reply.trim() || !selectedChat) return;

    try {
      const res = await axios.post(
        `http://localhost:5000/contact-messages/reply/${selectedChat._id}`,
        {
          message: reply,
        },
      );

      setReply("");

      // instant update
      setSelectedChat(res.data);

      await loadMessages();

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Reply Sent",
        showConfirmButton: false,
        timer: 1200,
      });
    } catch (error) {
      console.error(error);

      Swal.fire("Error", "Failed to send reply", "error");
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Conversation?",
      text: "This cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#7c3aed",
      confirmButtonText: "Delete",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`http://localhost:5000/contact-messages/${id}`);

      const filtered = messages.filter((m) => m._id !== id);

      setMessages(filtered);
      setSelectedChat(filtered[0] || null);

      Swal.fire({
        icon: "success",
        title: "Deleted",
        timer: 1000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error(error);

      Swal.fire("Error", "Delete failed", "error");
    }
  };

  return (
    <div className="h-screen bg-slate-100 p-5">
      <div className="h-full rounded-[30px] overflow-hidden border border-slate-200 bg-white shadow-xl">
        <div className="grid grid-cols-12 h-full">
          {/* SIDEBAR */}
          <div className="col-span-4 border-r bg-white flex flex-col h-full overflow-hidden min-h-0">
            {/* Header */}
            <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white p-6 shrink-0">
              <h2 className="text-2xl font-bold">Student Messages</h2>

              <p className="text-sm opacity-90">
                {messages.length} conversations
              </p>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto min-h-0">
              {loading ? (
                <p className="p-5 text-gray-500">Loading...</p>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <MessageCircle size={50} />
                  <p>No Messages</p>
                </div>
              ) : (
                messages.map((msg) => {
                  const lastMessage = msg.messages?.[msg.messages.length - 1];

                  return (
                    <div
                      key={msg._id}
                      onClick={() => setSelectedChat(msg)}
                      className={`p-4 border-b cursor-pointer transition-all duration-200 ${
                        selectedChat?._id === msg._id
                          ? "bg-violet-50 border-l-4 border-violet-600"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white flex items-center justify-center font-bold">
                            {msg.name?.charAt(0)}
                          </div>

                          {msg.status === "unread" && (
                            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center">
                            <h3 className="font-semibold truncate">
                              {msg.name}
                            </h3>

                            <span
                              className={`text-xs px-2 py-1 rounded-full ${
                                msg.status === "unread"
                                  ? "bg-red-100 text-red-600"
                                  : "bg-green-100 text-green-600"
                              }`}
                            >
                              {msg.status}
                            </span>
                          </div>

                          <p className="text-xs text-gray-500 truncate">
                            {msg.email}
                          </p>

                          <p className="text-sm text-gray-600 truncate mt-1">
                            {lastMessage?.message || "No message"}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* CHAT AREA */}
          <div className="col-span-8 flex flex-col bg-slate-50 h-full overflow-hidden min-h-0">
            {!selectedChat ? (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-lg">
                Select a conversation
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="bg-white border-b p-5 flex justify-between items-center shadow-sm">
                  <div>
                    <h2 className="font-bold text-xl">{selectedChat.name}</h2>

                    <p className="text-sm text-gray-500">
                      {selectedChat.email}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(selectedChat._id)}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-0 max-h-full scroll-smooth">
                  {selectedChat.messages?.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        msg.sender === "admin" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[70%] px-5 py-3 rounded-3xl shadow-sm break-words ${
                          msg.sender === "admin"
                            ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
                            : "bg-white border"
                        }`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="bg-white border-t p-4 flex gap-3 ">
                  <input
                    type="text"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleReply()}
                    placeholder="Type your reply..."
                    className="flex-1 border rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-violet-500"
                  />

                  <button
                    onClick={handleReply}
                    className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 text-white px-6 rounded-2xl flex items-center gap-2"
                  >
                    <Send size={18} />
                    Send
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
