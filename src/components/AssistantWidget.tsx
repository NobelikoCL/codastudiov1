import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Loader2, User, Bot } from 'lucide-react';
import axios from 'axios';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './AssistantWidget.css';

function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '¡Hola! Soy la asistente de Coda Studio. Estoy aquí para ayudarte a transformar tu negocio con tecnología premium y automatización. ¿En qué puedo apoyarte hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const saveLeadToFirestore = async (leadData: any) => {
    try {
      await addDoc(collection(db, 'leads'), {
        ...leadData,
        source: 'AI Assistant',
        status: 'Nuevo',
        createdAt: serverTimestamp()
      });
      console.log("Lead sincronizado con Backoffice");
    } catch (err) {
      console.error("Error saving lead:", err);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('/api/chat', {
        messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content }))
      });

      let assistantContent = response.data.choices[0].message.content;
      
      // Detect and extract Lead Data Signal
      const leadMatch = assistantContent.match(/\[LEAD_DATA:(.*?)\]/);
      if (leadMatch) {
        try {
          const leadData = JSON.parse(leadMatch[1]);
          await saveLeadToFirestore(leadData);
          // Remove the signal from the visual message
          assistantContent = assistantContent.replace(/\[LEAD_DATA:.*?\]/, '').trim();
        } catch (e) {
          console.error("Error parsing lead signal");
        }
      }

      setMessages(prev => [...prev, { role: 'assistant', content: assistantContent }]);
    } catch (error: any) {
      console.error("Assistant Error:", error);
      const errorMsg = error.response?.data?.error || 'Lo siento, he tenido un pequeño problema técnico. ¿Podrías intentar de nuevo?';
      setMessages(prev => [...prev, { role: 'assistant', content: errorMsg }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="assistant-widget-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="assistant-chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
          >
            <div className="chat-header">
              <div className="header-info">
                <div className="status-dot"></div>
                <h3>Coda Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="close-btn">
                <X size={20} />
              </button>
            </div>

            <div className="chat-messages" ref={scrollRef}>
              {messages.map((msg, idx) => (
                <div key={idx} className={`message-wrapper ${msg.role}`}>
                  <div className="message-icon">
                    {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className="message-bubble">
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="message-wrapper assistant">
                  <div className="message-icon"><Bot size={14} /></div>
                  <div className="message-bubble typing">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                  </div>
                </div>
              )}
            </div>

            <form className="chat-input" onSubmit={handleSend}>
              <input 
                type="text" 
                placeholder="Escribe tu mensaje..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
              />
              <button type="submit" disabled={loading || !input.trim()}>
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        className={`assistant-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}

export default AssistantWidget;
