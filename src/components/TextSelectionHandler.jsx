import React, { useState, useEffect } from 'react';
import './TextSelectionHandler.css';

const TextSelectionHandler = () => {
  const [selectedText, setSelectedText] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      const text = selection.toString().trim();

      if (text.length > 0 && text.length < 500) { // Reasonable length check
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        setSelectedText(text);
        setPosition({ x: rect.left + window.scrollX, y: rect.top + window.scrollY - 10 });
        setShowPopup(true);
      } else {
        setShowPopup(false);
      }
    };

    const handleDeselect = () => {
      setTimeout(() => {
        if (window.getSelection().toString().trim() === '') {
          setShowPopup(false);
        }
      }, 100);
    };

    document.addEventListener('mouseup', handleSelection);
    document.addEventListener('mousedown', handleDeselect);

    return () => {
      document.removeEventListener('mouseup', handleSelection);
      document.removeEventListener('mousedown', handleDeselect);
    };
  }, []);

  const handleAskAI = async () => {
    if (!selectedText) return;

    try {
      const token = localStorage.getItem('access_token');
      if (!token) {
        alert('Please log in first to use the AI features.');
        return;
      }

      const aiResponse = await fetch('/api/ai/query/selection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          selected_text: selectedText,
          question: "Explain this concept or provide more details."
        })
      });

      if (!aiResponse.ok) {
        throw new Error(`API error: ${aiResponse.status}`);
      }

      const data = await aiResponse.json();

      // Show the response in an alert or modal
      alert(`AI Response:\n\n${data.answer}`);
    } catch (error) {
      alert(`Error: ${error.message || 'Could not get response from AI service'}`);
    }

    setShowPopup(false);
  };

  if (!showPopup || !selectedText) return null;

  return (
    <div
      className="text-selection-popup"
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        zIndex: 10000,
        background: '#007cba',
        color: 'white',
        padding: '5px 10px',
        borderRadius: '4px',
        cursor: 'pointer',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
      }}
      onClick={handleAskAI}
    >
      Ask AI about this
    </div>
  );
};

export default TextSelectionHandler;