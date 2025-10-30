import React from 'react';
import { ChatSidePanel } from './ChatSidePanel';
import type { ChatKitOptions } from '@openai/chatkit';

/**
 * Example application demonstrating ChatSidePanel usage
 *
 * This is a complete example showing how to integrate ChatKit
 * as a right-side panel in your application.
 */
export function ChatSidePanelExample() {
  // Configure ChatKit options
  const chatKitOptions: ChatKitOptions = {
    api: {
      // Option 1: Use hosted API (recommended for production)
      // hosted: {
      //   publicToken: 'your-public-token-here'
      // },

      // Option 2: Use custom fetch function
      custom: {
        fetch: async (params) => {
          // Implement your custom chat logic here
          // This is just a demo - replace with your actual API
          return new ReadableStream({
            start(controller) {
              const message = 'Hello! This is a demo response. Configure the API to enable real chat functionality.';
              controller.enqueue(
                new TextEncoder().encode(`data: ${JSON.stringify({ type: 'text', text: message })}\n\n`)
              );
              controller.close();
            },
          });
        },
      },
    },
    theme: {
      colorScheme: 'light',
      color: {
        accent: '#667eea',
      },
      radius: 'round',
      density: 'normal',
    },
    header: {
      title: 'Chat Assistant',
      subtitle: 'How can I help you today?',
    },
    startScreen: {
      title: 'Welcome!',
      subtitle: 'Ask me anything',
      prompts: [
        { text: 'What can you help me with?' },
        { text: 'Tell me a joke' },
        { text: 'Explain quantum computing' },
        { text: 'Help me with coding' },
      ],
    },
    composer: {
      placeholder: 'Type your message...',
      submitOnEnter: true,
    },
  };

  return (
    <ChatSidePanel
      options={chatKitOptions}
      panelTitle="💬 Chat Assistant"
      panelWidth={420}
      onOpen={() => console.log('Chat panel opened')}
      onClose={() => console.log('Chat panel closed')}
    >
      {/* Your main application content goes here */}
      <MainContent />
    </ChatSidePanel>
  );
}

/**
 * Example main content component
 */
function MainContent() {
  return (
    <div style={styles.mainContentWrapper}>
      <div style={styles.contentInner}>
        <h1 style={styles.heading}>Welcome to ChatKit Demo</h1>
        <p style={styles.paragraph}>
          This is a demonstration of ChatKit integrated as a right-side panel.
          Click the chat button in the bottom-right corner to open the chat interface.
        </p>
        <p style={styles.paragraph}>
          The chat panel slides in from the right, creating a seamless experience
          where you can interact with the AI while keeping your main content visible.
        </p>

        <div style={styles.features}>
          <div style={styles.featureCard}>
            <h3 style={styles.featureTitle}>🎨 Beautiful UI</h3>
            <p style={styles.featureText}>
              Clean and modern interface with smooth animations
            </p>
          </div>
          <div style={styles.featureCard}>
            <h3 style={styles.featureTitle}>📱 Responsive</h3>
            <p style={styles.featureText}>
              Works perfectly on desktop, tablet, and mobile devices
            </p>
          </div>
          <div style={styles.featureCard}>
            <h3 style={styles.featureTitle}>⚡ Fast & Smooth</h3>
            <p style={styles.featureText}>
              Optimized performance with GPU-accelerated transitions
            </p>
          </div>
          <div style={styles.featureCard}>
            <h3 style={styles.featureTitle}>🔧 Customizable</h3>
            <p style={styles.featureText}>
              Easy to customize colors, sizes, and behavior
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Example styles (use your preferred styling solution)
 */
const styles: { [key: string]: React.CSSProperties } = {
  mainContentWrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '2rem',
  },
  contentInner: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '3rem',
    marginBottom: '1rem',
    fontWeight: 700,
  },
  paragraph: {
    fontSize: '1.25rem',
    lineHeight: 1.8,
    marginBottom: '1.5rem',
    opacity: 0.95,
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginTop: '3rem',
  },
  featureCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '1.5rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  featureTitle: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
  },
  featureText: {
    fontSize: '1rem',
    opacity: 0.9,
  },
};

export default ChatSidePanelExample;
