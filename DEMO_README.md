# ChatKit Side Panel Demo

This directory contains demo implementations of ChatKit with a right-side panel layout.

## Quick Start

### HTML Demo (Standalone)

Open `demo-chat-panel.html` directly in your browser to see a standalone implementation:

```bash
# Option 1: Open directly
open demo-chat-panel.html

# Option 2: Use a local server
npx serve .
# Then navigate to http://localhost:3000/demo-chat-panel.html
```

**Features:**
- Pure HTML/CSS/JavaScript (no build step required)
- Smooth slide-in animation from the right
- Responsive design with mobile support
- Overlay backdrop on mobile
- Keyboard support (ESC to close)
- Toggle button with smooth animations

### React Demo

For React applications, see the examples in `packages/chatkit-react/src/examples/`:

```tsx
import { ChatSidePanel } from '@openai/chatkit-react/examples';

function App() {
  return (
    <ChatSidePanel
      options={{
        api: { hosted: { publicToken: 'your-token' } }
      }}
    >
      <YourContent />
    </ChatSidePanel>
  );
}
```

## Demo Features

### Right-Side Panel Layout
- **Width:** 420px (customizable)
- **Animation:** Smooth cubic-bezier slide-in
- **Shadow:** Subtle depth effect
- **Header:** Title + close button
- **Content:** Full ChatKit integration

### Interaction Patterns
1. Click the floating chat button (bottom-right) to open
2. Click the × button or press ESC to close
3. Click the overlay (mobile) to close
4. Smooth GPU-accelerated transitions

### Responsive Behavior
- **Desktop (>768px):** Side panel with 420px width
- **Mobile (<768px):** Full-screen panel with overlay
- **Tablet:** Adaptive width with overlay option

## Customization

### Colors
Edit the gradient in `demo-chat-panel.html`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Panel Width
Change the `panelWidth` variable or CSS:
```javascript
const panelWidth = 450; // pixels
```

### Animation Speed
Modify transition duration:
```css
transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

## Integration with ChatKit

To enable actual chat functionality, include the ChatKit library:

```html
<script src="https://cdn.openai.com/chatkit/chatkit.js"></script>
```

Then configure your API:
```javascript
const options = {
  api: {
    hosted: { publicToken: 'your-token' }
    // or custom: { fetch: yourFetchFunction }
  }
};
```

## File Structure

```
chatkit-js/
├── demo-chat-panel.html              # Standalone HTML demo
├── DEMO_README.md                    # This file
└── packages/
    └── chatkit-react/
        └── src/
            └── examples/
                ├── ChatSidePanel.tsx          # React component
                ├── ChatSidePanelExample.tsx   # Usage example
                ├── index.ts                   # Exports
                └── README.md                  # Full documentation
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Next Steps

1. **Try the demo:** Open `demo-chat-panel.html` in your browser
2. **Read the docs:** See `packages/chatkit-react/src/examples/README.md`
3. **Integrate:** Copy the pattern into your application
4. **Customize:** Modify colors, sizes, and behavior to match your design

## Resources

- [ChatKit Documentation](./packages/docs)
- [React Examples](./packages/chatkit-react/src/examples)
- [Type Definitions](./packages/chatkit)

## License

MIT
