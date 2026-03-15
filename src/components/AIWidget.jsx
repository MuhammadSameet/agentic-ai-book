import React, { useState } from 'react';
import './AIWidget.css';

// Backend API URL
const API_BASE_URL = 'http://localhost:8000';

const AIWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse('');
    setError('');

    try {
      const aiResponse = await fetch(`${API_BASE_URL}/api/ai/query/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query, top_k: 3 })
      });

      if (!aiResponse.ok) {
        throw new Error(`API error: ${aiResponse.status}`);
      }

      const data = await aiResponse.json();
      setResponse(data.answer);
    } catch (err) {
      setError(`Error: ${err.message || 'Failed to get response from AI service'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`ai-widget ${isOpen ? 'ai-widget-open' : 'ai-widget-closed'}`}>
      <button
        className="ai-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
      >
        💬 AI Assistant
      </button>

      {isOpen && (
        <div className="ai-panel">
          <form onSubmit={handleSubmit} className="ai-form">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about the book content..."
              rows="3"
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Thinking...' : 'Ask AI'}
            </button>
          </form>

          {error && (
            <div className="ai-error">
              <p>{error}</p>
            </div>
          )}

          {response && (
            <div className="ai-response">
              <h4>AI Response:</h4>
              <p>{response}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIWidget;