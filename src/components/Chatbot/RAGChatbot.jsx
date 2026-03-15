import React, { useState, useRef, useEffect } from 'react';
import './RAGChatbot.css';

const RAGChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: '👋 Hi! I\'m your AI assistant powered by Cohere + Qdrant + Gemini. Ask me anything about Physical AI, Robotics, Humanoids, or any topic from the textbook!',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const [confidence, setConfidence] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userQuery = query.trim();
    setQuery('');
    setIsLoading(true);
    setSources([]);
    setConfidence(0);

    // Add user message
    setMessages(prev => [...prev, {
      type: 'user',
      content: userQuery,
      timestamp: new Date()
    }]);

    try {
      // Use client-side RAG directly
      console.log('Using client-side RAG for query:', userQuery);
      const { queryRAG } = await import('../../lib/rag-api');
      const data = await queryRAG(userQuery, 5);

      // Add bot response
      setMessages(prev => [...prev, {
        type: 'bot',
        content: data.answer,
        sources: data.sources,
        confidence: data.confidence,
        timestamp: new Date()
      }]);

      setSources(data.sources || []);
      setConfidence(data.confidence || 0);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [...prev, {
        type: 'bot',
        content: `❌ Error: ${err.message}. Please make sure the backend is running at http://localhost:8000`,
        timestamp: new Date(),
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatSource = (source) => {
    return source
      .replace(/\\/g, '/')
      .replace(/.*\//, '')
      .replace('.md', '')
      .replace(/-/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  const suggestedQuestions = [
    "What is Physical AI?",
    "How do PID controllers work?",
    "Explain inverse kinematics",
    "What is sensor fusion?"
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        className={`chat-toggle ${isOpen ? 'chat-toggle-open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
      >
        <div className="chat-toggle-icon">
          {isOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <span className="pulse-dot"></span>
            </>
          )}
        </div>
        <span className="chat-toggle-text">
          {isOpen ? 'Close' : 'AI Assistant'}
        </span>
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="chat-panel">
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-header-icon">🤖</div>
              <div className="chat-header-text">
                <h3>AI Assistant</h3>
                <span className="chat-status">
                  <span className="status-dot"></span>
                  {isLoading ? 'Thinking...' : 'Online'}
                </span>
              </div>
            </div>
            <button 
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.type} ${msg.isError ? 'message-error' : ''}`}
              >
                <div className="message-avatar">
                  {msg.type === 'user' ? '👤' : '🤖'}
                </div>
                <div className="message-content">
                  <div className="message-text">
                    {msg.content.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < msg.content.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </div>
                  
                  {/* Sources */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="message-sources">
                      <h4>📚 Sources:</h4>
                      <div className="sources-list">
                        {msg.sources.map((source, idx) => (
                          <span key={idx} className="source-tag">
                            {formatSource(source)}
                          </span>
                        ))}
                      </div>
                      {msg.confidence && (
                        <div className="confidence-score">
                          <span>Confidence: </span>
                          <div className="confidence-bar">
                            <div 
                              className="confidence-fill" 
                              style={{ width: `${msg.confidence * 100}%` }}
                            ></div>
                          </div>
                          <span>{Math.round(msg.confidence * 100)}%</span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  <span className="message-time">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="message bot">
                <div className="message-avatar">🤖</div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length <= 2 && (
            <div className="suggested-questions">
              <p>💡 Try asking:</p>
              <div className="suggestions-list">
                {suggestedQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    className="suggestion-chip"
                    onClick={() => setQuery(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <form className="chat-input-form" onSubmit={handleSubmit}>
            <div className="chat-input-wrapper">
              <textarea
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about Physical AI, Robotics, Humanoids..."
                rows="1"
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
              <button 
                type="submit" 
                disabled={isLoading || !query.trim()}
                className="send-button"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default RAGChatbot;
