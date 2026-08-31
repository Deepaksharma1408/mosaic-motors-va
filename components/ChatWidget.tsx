'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '@/context/BookingContext';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { 
  MessageSquare, 
  X, 
  Send, 
  Wrench, 
  Bot, 
  User, 
  Phone, 
  Calendar, 
  Clock, 
  HelpCircle,
  CheckCircle2
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  action?: 'book' | 'call' | 'hours';
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: "👋 Hi there! Welcome to Mosaic Motors VA. I'm your digital service assistant. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { openBooking } = useBooking();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const quickReplies = [
    { label: "Book Appointment", icon: Calendar, action: () => handleQuickAction("Book Appointment", "book") },
    { label: "Check Shop Hours", icon: Clock, action: () => handleQuickAction("What are your operating hours?", "hours") },
    { label: "Request Callback", icon: Phone, action: () => handleQuickAction("Request a Callback", "call") },
    { label: "State Inspection Info", icon: HelpCircle, action: () => handleQuickAction("Tell me about VA State Inspection", "inspection") },
  ];

  const handleQuickAction = (userText: string, key: string) => {
    // Add user message
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // // TODO: connect backend - Connect real-time AI Chatbot API (e.g. OpenAI Assistant API or Twilio Flex)

    setTimeout(() => {
      let botResponseText = "";
      let action: ChatMessage['action'] = undefined;

      switch (key) {
        case 'book':
          botResponseText = "Great! You can select your vehicle details and preferred time slot using our instant online booking system.";
          action = 'book';
          break;
        case 'hours':
          botResponseText = `Our shop at ${SITE_CONFIG.address.formatted} is open:\n• Mon-Fri: 7:30 AM - 6:00 PM\n• Saturday: 8:00 AM - 3:00 PM\n• Sunday: Closed`;
          action = 'hours';
          break;
        case 'call':
          botResponseText = `Our team is available at ${SITE_CONFIG.contact.phone}. You can also type your phone number below and our service manager will call you back within 15 minutes!`;
          action = 'call';
          break;
        case 'inspection':
          botResponseText = "Mosaic Motors is an Official Certified Commonwealth of Virginia State Inspection Station. State inspections take ~30 minutes for $20.00.";
          break;
        default:
          botResponseText = "Thank you for reaching out! Our master technician Dave will assist you with any questions. Call us directly at (703) 555-0199.";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setInputValue('');
    handleQuickAction(userText, 'custom');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-[90vw] sm:w-[380px] h-[520px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header Bar */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white flex items-center gap-1.5">
                    Mosaic Auto Assistant
                  </h4>
                  <p className="text-[11px] text-emerald-400 font-medium">Online • Instant Help</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 mt-1">
                      <Wrench className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none font-medium'
                      : 'bg-white text-slate-800 rounded-bl-none border border-slate-200 shadow-sm'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Context Action Button in Bot Response */}
                    {msg.action === 'book' && (
                      <button
                        onClick={() => {
                          setIsOpen(false);
                          openBooking();
                        }}
                        className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Launch Booking Calendar</span>
                      </button>
                    )}

                    {msg.action === 'call' && (
                      <a
                        href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                        className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-sm transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-blue-400" />
                        <span>Call Shop ({SITE_CONFIG.contact.phone})</span>
                      </a>
                    )}

                    <span className={`block text-[9px] mt-1 text-right ${
                      msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                    }`}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 mt-1">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-2 items-center text-slate-400 text-xs italic">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-100" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-200" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Reply Pills */}
            <div className="p-2 bg-slate-100 border-t border-slate-200 flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickReplies.map((qr, idx) => {
                const Icon = qr.icon;
                return (
                  <button
                    key={idx}
                    onClick={qr.action}
                    className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white hover:bg-blue-50 border border-slate-200 text-[11px] font-bold text-slate-700 hover:text-blue-600 transition-colors shadow-2xs"
                  >
                    <Icon className="w-3 h-3 text-blue-600" />
                    <span>{qr.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                placeholder="Ask about repairs, quotes, hours..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-100 text-slate-900 border border-slate-200 focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="px-3.5 py-2 rounded-xl bg-blue-600 disabled:opacity-40 hover:bg-blue-700 text-white font-bold transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Bubble */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl shadow-blue-600/50 hover:bg-blue-700 transition-colors relative group"
          aria-label="Open Chat Widget"
        >
          <MessageSquare className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
          
          {/* Tooltip on hover */}
          <span className="absolute right-16 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none">
            Need Auto Repair Help? Chat with us!
          </span>
        </motion.button>
      )}
    </div>
  );
}
