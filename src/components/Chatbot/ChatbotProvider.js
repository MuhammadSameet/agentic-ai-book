/**
 * ChatbotProvider - Globally integrates the RAG Chatbot
 * This component is loaded via docusaurus.config.js clientModules
 */

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Only run in browser (not during SSR)
if (ExecutionEnvironment.canUseDOM) {
  // Create chatbot container
  const chatbotContainer = document.createElement('div');
  chatbotContainer.id = 'rag-chatbot-container';
  document.body.appendChild(chatbotContainer);

  // Dynamically import and render the chatbot
  import('./RAGChatbot.jsx').then(({ default: RAGChatbot }) => {
    // We'll use a simple approach - inject the component via React portal
    // For Docusaurus, we'll create a custom HTML structure

    const chatbotHTML = `
      <div id="rag-chatbot-root"></div>
    `;

    chatbotContainer.innerHTML = chatbotHTML;

    // Store for later use
    window.__RAG_CHATBOT_CONTAINER__ = chatbotContainer;
  }).catch(err => {
    console.warn('RAG Chatbot failed to load:', err);
  });
}

export default null;
