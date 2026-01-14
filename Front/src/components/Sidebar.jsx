import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import { MagnifyingGlassIcon, TrashIcon } from "@heroicons/react/24/solid";
import moment from 'moment';

const Sidebar = () => {
  const { chats, setSelectedChat,setChats,selectedChat, setMessages,setChatId, theme, setTheme, user, navigate } = useAppContext();
  const [search, setSearch] = useState('');
  const handleNewChat = () => {
     const newChat = {
      clientId: Date.now().toString(),

    title: "New Chat",
    messages: [],
    createdAt: new Date(),
  };
  setChats((prev) => [newChat, ...prev]);

  setSelectedChat(newChat) ;
  setMessages([]);
  setChatId(null);

  
};

  return (
    <div className="flex flex-col h-screen min-w-72 p-5
      dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r
      border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1">

      {/* Logo */}
      <img
        src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
        alt="App logo"
        className="w-full max-w-48"
      />

      {/* New Chat Button */}
      <button className="flex justify-center items-center w-full py-2 mt-10
        text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md 
        cursor-pointer" onClick={handleNewChat}>
        <span className="mr-2 text-xl">+</span>New Chat
      </button>

      {/* Search Conversations */}
      <div className="flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md">
        <MagnifyingGlassIcon className="w-4 h-4 text-gray-600 dark:text-white" />
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          type="text"
          placeholder="Search conversations"
          className="text-xs placeholder:text-gray-400 outline-none"
        />
      </div>

   <div className="mt-6 flex-1 overflow-y-auto space-y-2">
  {chats
    .filter((c) =>
      c.title.toLowerCase().includes(search.toLowerCase())
    )
    .map((chat) => (
      <div
        key={chat._id || chat.clientId}
        onClick={() => {
          setSelectedChat(chat);
          setMessages(chat.messages || []);
          setChatId(chat._id || null);
        }}
        className={`cursor-pointer p-2 rounded-md 
          ${selectedChat?.clientId === chat.clientId || selectedChat?._id === chat._id
            ? "bg-purple-100 dark:bg-purple-900"
            : "hover:bg-gray-200 dark:hover:bg-gray-700"}`}
      >
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">
            {chat.title || "Untitled Chat"}
          </span>
          <span className="text-xs text-gray-500">
            {moment(chat.createdAt).fromNow()}
          </span>
        </div>
      </div>
    ))}
</div>

      
    </div>
  );
};

export default Sidebar;