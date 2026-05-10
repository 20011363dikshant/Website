import React, { useState } from 'react';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';

const ChatPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi! I am your Education Assistant. How can I help you today?' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const predefinedQuestions = [
    'Course details',
    'Fees structure',
    'Book a free demo',
    'Talk to a counsellor'
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;

    setMessages([...messages, { id: Date.now(), type: 'user', text }]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "Thanks for your interest! A counsellor will get back to you shortly.";
      if (text.includes('demo')) botResponse = "Great! You can book a demo by filling out our application form. Would you like me to open it for you?";
      if (text.includes('fees')) botResponse = "Our courses start from ₹50,000. Which course are you interested in?";
      
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      {isOpen ? (
        <div className="bg-white w-80 md:w-96 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-indigo-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="text-white w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold">EdCRM Assistant</h4>
                <p className="text-indigo-100 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 h-80 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.type === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 shadow-sm border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Predefined Questions */}
          <div className="p-2 bg-white border-t border-slate-100 overflow-x-auto flex gap-2 no-scrollbar">
            {predefinedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 rounded-full text-xs font-medium text-slate-600 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend(inputValue)}
              placeholder="Type your message..."
              className="flex-1 text-sm outline-none bg-slate-100 px-4 py-2 rounded-full focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all"
            />
            <button 
              onClick={() => handleSend(inputValue)}
              className="bg-indigo-600 p-2 rounded-full text-white hover:bg-indigo-700 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-indigo-600 w-16 h-16 rounded-full shadow-lg shadow-indigo-300 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all group"
        >
          <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold">1</span>
        </button>
      )}
    </div>
  );
};

export default ChatPopup;
