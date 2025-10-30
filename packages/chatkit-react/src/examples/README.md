# ChatKit React Examples

This directory contains example implementations and layout patterns for integrating ChatKit into your React application.

## Available Examples

### 1. ChatSidePanel

A right-side sliding panel component that provides a complete chat interface without disrupting your main application content.

**Features:**
- 🎨 Smooth slide-in animation from the right
- 📱 Responsive design (mobile-friendly)
- ⌨️ Keyboard support (ESC to close)
- 🎯 Customizable width, title, and styling
- 🔔 Event callbacks for open/close actions
- 🎭 Optional overlay for mobile views

## Quick Start

### Installation

First, install the ChatKit React package:

```bash
npm install @openai/chatkit-react
# or
pnpm add @openai/chatkit-react
```

### Basic Usage

```tsx
import React from 'react';
import { ChatSidePanel } from '@openai/chatkit-react/examples';

function App() {
  return (
    <ChatSidePanel
      options={{
        api: {
          hosted: {
            publicToken: 'your-public-token-here'
          }
        },
        theme: {
          colorScheme: 'light',
          color: { accent: '#667eea' }
        }
      }}
      panelTitle="💬 Chat Assistant"
      panelWidth={420}
    >
      {/* Your main application content */}
      <YourMainContent />
    </ChatSidePanel>
  );
}
```

### Advanced Usage

```tsx
import React, { useState } from 'react';
import { ChatSidePanel } from '@openai/chatkit-react/examples';
import type { ChatKitOptions } from '@openai/chatkit';

function App() {
  const [chatOpen, setChatOpen] = useState(false);

  const chatOptions: ChatKitOptions = {
    api: {
      custom: {
        fetch: async (params) => {
          // Your custom API integration
          const response = await fetch('/api/chat', {
            method: 'POST',
            body: JSON.stringify(params),
          });
          return response.body;
        },
      },
    },
    theme: {
      colorScheme: 'dark',
      color: {
        accent: '#10a37f',
      },
      radius: 'round',
      density: 'compact',
    },
    header: {
      title: 'Support Chat',
      subtitle: 'We\'re here to help!',
    },
    startScreen: {
      title: 'How can we help?',
      prompts: [
        { text: 'I need help with my account' },
        { text: 'Technical support' },
        { text: 'Billing question' },
      ],
    },
  };

  return (
    <ChatSidePanel
      options={chatOptions}
      panelTitle="Support"
      panelWidth={450}
      defaultOpen={false}
      showOverlay={true}
      onOpen={() => {
        console.log('Chat opened');
        setChatOpen(true);
      }}
      onClose={() => {
        console.log('Chat closed');
        setChatOpen(false);
      }}
      toggleButton={<span>💬 Help</span>}
      className="my-custom-class"
    >
      <YourMainContent />
    </ChatSidePanel>
  );
}
```

## Component API

### ChatSidePanel Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `ChatKitOptions` | **required** | ChatKit configuration options |
| `defaultOpen` | `boolean` | `false` | Initial open state of the panel |
| `toggleButton` | `React.ReactNode` | `💬` | Custom toggle button content |
| `panelWidth` | `number` | `420` | Panel width in pixels |
| `showOverlay` | `boolean` | `true` | Whether to show overlay on mobile |
| `panelTitle` | `string` | `'Chat Assistant'` | Panel header title |
| `onOpen` | `() => void` | - | Callback when panel opens |
| `onClose` | `() => void` | - | Callback when panel closes |
| `className` | `string` | `''` | Custom CSS class for container |
| `children` | `React.ReactNode` | - | Main content area children |

## Styling

The `ChatSidePanel` component uses inline styles by default for easy integration. However, you can customize the appearance in several ways:

### Option 1: CSS Variables

```css
.chatkit-side-panel-container {
  --panel-width: 450px;
  --panel-shadow: -4px 0 24px rgba(0, 0, 0, 0.2);
  --toggle-button-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Option 2: Custom Component

Copy the `ChatSidePanel.tsx` file and modify the styles object to match your design system:

```tsx
const customStyles = {
  ...styles,
  chatPanel: {
    ...styles.chatPanel,
    background: 'var(--your-surface-color)',
    boxShadow: 'var(--your-shadow)',
  },
};
```

### Option 3: Tailwind CSS

Replace inline styles with Tailwind classes:

```tsx
<div className="fixed right-0 top-0 h-screen w-[420px] bg-white shadow-xl">
  {/* ... */}
</div>
```

## Integration with Routing

The component works seamlessly with React Router or Next.js:

```tsx
// React Router
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <ChatSidePanel options={chatOptions}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </ChatSidePanel>
    </BrowserRouter>
  );
}

// Next.js
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ChatSidePanel options={chatOptions}>
          {children}
        </ChatSidePanel>
      </body>
    </html>
  );
}
```

## Accessibility

The component includes:
- ARIA labels for buttons
- Keyboard navigation (ESC to close)
- Focus management
- Screen reader support

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Examples

See `ChatSidePanelExample.tsx` for a complete working example with:
- Custom API integration
- Theme configuration
- Event handling
- Responsive layout

## Standalone HTML Demo

For a vanilla JavaScript implementation, see `/demo-chat-panel.html` in the root directory. This demonstrates the same pattern without React dependencies.

## License

MIT
