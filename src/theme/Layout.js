import React from 'react';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme-original/Layout';
import RAGChatbot from '../components/Chatbot/RAGChatbot';
import TextSelectionHandler from '../components/TextSelectionHandler';
import './layout.css';

export default function LayoutWrapper(props) {
  const location = useLocation();

  // Don't show chatbot on certain pages
  const shouldShowChatbot = !location.pathname.includes('/api/') && 
                            !location.pathname.includes('/auth') &&
                            location.pathname !== '/routes';

  return (
    <>
      <Layout {...props}>
        {props.children}
      </Layout>

      {/* RAG Chatbot - Modern Responsive UI */}
      {shouldShowChatbot && (
        <>
          <RAGChatbot />
          <TextSelectionHandler />
        </>
      )}
    </>
  );
}
