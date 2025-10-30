import React, { useState, useEffect } from 'react';
import { ChatKit, useChatKit } from '../index';
import type { ChatKitOptions } from '@openai/chatkit';

/**
 * Props for the ChatSidePanel component
 */
export interface ChatSidePanelProps {
  /** ChatKit configuration options */
  options: ChatKitOptions;
  /** Initial open state of the panel */
  defaultOpen?: boolean;
  /** Custom toggle button text or element */
  toggleButton?: React.ReactNode;
  /** Panel width in pixels */
  panelWidth?: number;
  /** Whether to show overlay on mobile */
  showOverlay?: boolean;
  /** Custom panel title */
  panelTitle?: string;
  /** Callback when panel opens */
  onOpen?: () => void;
  /** Callback when panel closes */
  onClose?: () => void;
  /** Custom CSS class for the container */
  className?: string;
  /** Children to render in the main content area */
  children?: React.ReactNode;
}

/**
 * ChatSidePanel - A right-side sliding panel component for ChatKit
 *
 * This component provides a complete layout with a main content area and a
 * chat panel that slides in from the right side. Perfect for adding chat
 * functionality without disrupting the main application flow.
 *
 * @example
 * ```tsx
 * import { ChatSidePanel } from '@openai/chatkit-react/examples';
 *
 * function App() {
 *   return (
 *     <ChatSidePanel
 *       options={{
 *         api: { hosted: { publicToken: 'your-token' } },
 *         theme: { colorScheme: 'light' }
 *       }}
 *     >
 *       <YourMainContent />
 *     </ChatSidePanel>
 *   );
 * }
 * ```
 */
export function ChatSidePanel({
  options,
  defaultOpen = false,
  toggleButton,
  panelWidth = 420,
  showOverlay = true,
  panelTitle = 'Chat Assistant',
  onOpen,
  onClose,
  className = '',
  children,
}: ChatSidePanelProps) {
  const [isPanelOpen, setIsPanelOpen] = useState(defaultOpen);
  const { control } = useChatKit(options);

  // Handle ESC key to close panel
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPanelOpen) {
        handleClosePanel();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isPanelOpen]);

  const handleOpenPanel = () => {
    setIsPanelOpen(true);
    onOpen?.();
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
    onClose?.();
  };

  return (
    <div className={`chatkit-side-panel-container ${className}`} style={styles.container}>
      {/* Main content area */}
      <main
        style={{
          ...styles.mainContent,
          marginRight: isPanelOpen ? `${panelWidth}px` : 0,
        }}
      >
        {children}
      </main>

      {/* Overlay (mobile) */}
      {showOverlay && (
        <div
          style={{
            ...styles.overlay,
            opacity: isPanelOpen ? 1 : 0,
            pointerEvents: isPanelOpen ? 'auto' : 'none',
          }}
          onClick={handleClosePanel}
        />
      )}

      {/* Chat panel */}
      <div
        style={{
          ...styles.chatPanel,
          width: panelWidth,
          transform: isPanelOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Panel header */}
        <div style={styles.panelHeader}>
          <div style={styles.panelTitle}>{panelTitle}</div>
          <button
            onClick={handleClosePanel}
            style={styles.closeButton}
            aria-label="Close chat"
          >
            ×
          </button>
        </div>

        {/* ChatKit container */}
        <div style={styles.panelContent}>
          <ChatKit control={control} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>

      {/* Toggle button */}
      {!isPanelOpen && (
        <button
          onClick={handleOpenPanel}
          style={styles.toggleButton}
          aria-label="Open chat"
        >
          {toggleButton || '💬'}
        </button>
      )}
    </div>
  );
}

/**
 * Inline styles for the component
 * Note: In production, consider using CSS modules, styled-components, or Tailwind CSS
 */
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    position: 'relative',
    overflow: 'hidden',
  },
  mainContent: {
    flex: 1,
    overflowY: 'auto',
    transition: 'margin-right 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.5)',
    transition: 'opacity 0.3s ease',
    zIndex: 999,
  },
  chatPanel: {
    position: 'fixed',
    right: 0,
    top: 0,
    maxWidth: '100vw',
    height: '100vh',
    background: 'white',
    boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.15)',
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem 1.5rem',
    borderBottom: '1px solid #e5e7eb',
    background: '#f9fafb',
  },
  panelTitle: {
    fontSize: '1.125rem',
    fontWeight: 600,
    color: '#111827',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#6b7280',
    padding: '0.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 6,
    transition: 'all 0.2s',
  },
  panelContent: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  toggleButton: {
    position: 'fixed',
    right: '2rem',
    bottom: '2rem',
    width: 60,
    height: 60,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s ease',
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

export default ChatSidePanel;
