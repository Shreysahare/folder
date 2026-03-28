import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Cpu } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Welcome to SYNAPSE.HACK! I'm your AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const responses: Record<string, string> = {
    'dates': "SYNAPSE.HACK starts on May 15th and runs for 48 hours until May 17th.",
    'tracks': "We have 5 main tracks: AI, Web3, HealthTech, FinTech, and Open Innovation.",
    'prizes': "The total prize pool is $50,000, with $25k for the first place!",
    'team': "Teams can have 1 to 4 members. We'll have a team-building event on Day 1.",
    'default': "That's a great question! For more specific details, please check our FAQ section or join our Discord server."
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.toLowerCase();
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');

    setTimeout(() => {
      let botResponse = responses.default;
      if (userMsg.includes('date') || userMsg.includes('when')) botResponse = responses.dates;
      if (userMsg.includes('track') || userMsg.includes('theme')) botResponse = responses.tracks;
      if (userMsg.includes('prize') || userMsg.includes('win')) botResponse = responses.prizes;
      if (userMsg.includes('team') || userMsg.includes('member')) botResponse = responses.team;

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    }, 800);
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[60]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-2xl flex items-center justify-center relative group"
        >
          <AnimatePresence mode="wait">
            {isOpen ? <X key="x" className="w-8 h-8" /> : <Sparkles key="msg" className="w-8 h-8" />}
          </AnimatePresence>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full border-4 border-white dark:border-darker animate-bounce" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50, x: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50, x: 50 }}
            className="fixed bottom-28 right-8 w-[350px] md:w-[400px] h-[550px] bg-white dark:bg-slate-900 rounded-[30px] border border-slate-200 dark:border-white/10 shadow-2xl z-[60] overflow-hidden flex flex-col glass"
          >
            <div className="p-6 bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-bold">SYNAPSE AI</h4>
                   <span className="text-[10px] uppercase tracking-widest opacity-80">Online & Ready</span>
                </div>
              </div>
              <Sparkles className="w-5 h-5 opacity-50" />
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white ml-auto rounded-br-none' 
                      : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 rounded-bl-none border border-slate-200 dark:border-white/10'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me about tracks, dates..."
                  className="flex-1 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
                />
                <button
                  onClick={handleSend}
                  className="p-3 bg-primary text-white rounded-xl hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
