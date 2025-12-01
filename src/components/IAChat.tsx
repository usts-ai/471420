import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IAChat: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: 'مرحبا! كيف حالك؟ (Bonjour ! Comment allez-vous ?)', sender: 'ia', timestamp: new Date() },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const responses = [
        'ممتاز! أنا بخير، شكرا (Excellent ! Je vais bien, merci)',
        'أنا أتعلم العربية (J\'apprends l\'arabe)',
        'هل يمكنك مساعدتي؟ (Pouvez-vous m\'aider ?)',
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const iaMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'ia',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, iaMessage]);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] p-6 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <h3 className="text-xl font-bold">Assistant IA</h3>
            <p className="text-white/90 text-sm">Pratiquez vos conversations en arabe</p>
          </div>
        </div>
      </div>

      <div className="h-96 overflow-y-auto p-4 bg-gray-50 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white'
                    : 'bg-white text-gray-800 shadow-md'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <span className="text-xs opacity-70 mt-2 block">
                  {message.timestamp.toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tapez votre message en arabe..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#87CEFA]"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            className="px-6 py-3 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
          >
            Envoyer
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default IAChat;
