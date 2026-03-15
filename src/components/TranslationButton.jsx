import React, { useState } from 'react';
import './TranslationButton.css';

const TranslationButton = ({ content, pageId }) => {
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedContent, setTranslatedContent] = useState(null);
  const [currentLang, setCurrentLang] = useState('en'); // Default to English
  const [error, setError] = useState('');

  const toggleTranslation = async () => {
    if (currentLang === 'ur') {
      // Switch back to English
      setTranslatedContent(null);
      setCurrentLang('en');
      setError('');
      return;
    }

    setIsTranslating(true);
    setError('');

    try {
      const response = await fetch('/api/translate/to-urdu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: content || document.querySelector('.markdown')?.innerText || '',
          page_id: pageId
        })
      });

      if (!response.ok) {
        throw new Error(`Translation API error: ${response.status}`);
      }

      const data = await response.json();
      setTranslatedContent(data.translation);
      setCurrentLang('ur');
    } catch (err) {
      setError(`Translation error: ${err.message || 'Failed to translate content'}`);
      console.error('Translation error:', err);
    } finally {
      setIsTranslating(false);
    }
  };

  // Get the current content to display
  const displayContent = currentLang === 'ur' && translatedContent ? translatedContent : content;

  return (
    <div className="translation-container">
      <button
        className={`translation-button ${currentLang === 'ur' ? 'active' : ''}`}
        onClick={toggleTranslation}
        disabled={isTranslating}
        title={currentLang === 'ur' ? 'Switch to English' : 'Translate to Urdu'}
      >
        {isTranslating ? 'Translating...' : currentLang === 'ur' ? '🌐 English' : '.Translate to Urdu'}
      </button>

      {error && (
        <div className="translation-error">
          {error}
        </div>
      )}

      {displayContent && currentLang === 'ur' && (
        <div className="translated-content">
          <div className="translation-marker">Urdu Translation:</div>
          <div className="content">{displayContent}</div>
        </div>
      )}
    </div>
  );
};

export default TranslationButton;