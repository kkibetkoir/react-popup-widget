# How to make a sharable widget in html page in react ?

# Creating a Shareable Widget in React for HTML Pages

To create a shareable widget that can be embedded in any HTML page using React, you'll need to follow these steps:

## Method 1: Using React and an iframe

### 1. Create your React widget component

```jsx
// src/Widget.js
import React from 'react';

const Widget = () => {
  return (
    <div style={{
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      backgroundColor: '#f9f9f9',
      maxWidth: '300px'
    }}>
      <h3>My Shareable Widget</h3>
      <p>This is a React widget that can be embedded anywhere!</p>
      <button onClick={() => alert('Widget clicked!')}>
        Click Me
      </button>
    </div>
  );
};

export default Widget;
```

### 2. Build your React app for production

```bash
npm run build
```

### 3. Host the built files

Upload the contents of your `build` folder to a CDN or web server.

### 4. Create an embed code for users

Provide this HTML snippet to users who want to embed your widget:

```html
<iframe 
  src="https://your-website.com/widget.html" 
  width="320" 
  height="200" 
  frameborder="0"
  scrolling="no"
></iframe>
```

## Method 2: Using Web Components (More Flexible)

### 1. Create a custom element wrapper

First, install the necessary packages:
```bash
npm install @webcomponents/webcomponentsjs react-web-component
```

### 2. Create your widget component

```jsx
// src/Widget.js
import React from 'react';

const Widget = ({ title = 'Default Title' }) => {
  return (
    <div className="widget">
      <h3>{title}</h3>
      <p>This is an embeddable React widget</p>
    </div>
  );
};

export default Widget;
```

### 3. Create the web component wrapper

```jsx
// src/createWidgetComponent.js
import React from 'react';
import ReactDOM from 'react-dom';
import Widget from './Widget';

class MyWidget extends HTMLElement {
  connectedCallback() {
    const mountPoint = document.createElement('div');
    this.attachShadow({ mode: 'open' }).appendChild(mountPoint);
    
    const title = this.getAttribute('title') || '';
    
    ReactDOM.render(
      <Widget title={title} />,
      mountPoint
    );
  }
}

customElements.define('my-widget', MyWidget);
```

### 4. Create an entry file for the web component

```js
// public/widget.js
import './createWidgetComponent';
```

### 5. Build your component

Configure your bundler (like webpack) to output a single JS file for the widget.

### 6. Provide embed code

Give users this code to embed:

```html
<script src="https://your-website.com/widget.js"></script>
<my-widget title="Custom Title"></my-widget>
```

## Method 3: Using React and a Script Tag (Simplest)

### 1. Create a widget loader script

```js
// public/widget-loader.js
(function() {
  // Create a div for our widget
  const widgetDiv = document.createElement('div');
  widgetDiv.id = 'my-react-widget';
  document.body.appendChild(widgetDiv);
  
  // Load React
  const reactScript = document.createElement('script');
  reactScript.src = 'https://unpkg.com/react@17/umd/react.production.min.js';
  document.head.appendChild(reactScript);
  
  const reactDOMScript = document.createElement('script');
  reactDOMScript.src = 'https://unpkg.com/react-dom@17/umd/react-dom.production.min.js';
  document.head.appendChild(reactDOMScript);
  
  // Load our widget after React is ready
  function loadWidget() {
    if (window.React && window.ReactDOM) {
      const widgetScript = document.createElement('script');
      widgetScript.src = 'https://your-website.com/widget.js';
      document.head.appendChild(widgetScript);
    } else {
      setTimeout(loadWidget, 100);
    }
  }
  
  loadWidget();
})();
```

### 2. Create your widget script

```js
// public/widget.js
ReactDOM.render(
  React.createElement(
    'div',
    { 
      style: {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        padding: '15px',
        background: 'white',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        borderRadius: '5px'
      }
    },
    'Hello from React Widget!'
  ),
  document.getElementById('my-react-widget')
);
```

### 3. Provide embed code

```html
<script src="https://your-website.com/widget-loader.js"></script>
```

## Best Practices

1. **Namespace your elements**: Use unique class/ID names to avoid conflicts
2. **Isolate styles**: Use shadow DOM or unique class names
3. **Make it configurable**: Allow customization through attributes/props
4. **Handle errors gracefully**: Account for missing dependencies
5. **Optimize size**: Keep the bundle small for faster loading

Choose the method that best fits your requirements for simplicity, flexibility, and isolation from the host page.


# what about using packages ?

# Using Packages to Create Shareable React Widgets

Several npm packages can simplify the process of creating embeddable React widgets. Here are the best options:

## 1. **react-embed** (Simple Embedding)

**Best for**: Basic widgets that need minimal configuration

```bash
npm install react-embed
```

**Usage**:
```jsx
import { Embed } from 'react-embed';

const MyWidget = () => (
  <Embed
    url="https://your-widget-url.com"
    width="300px"
    height="200px"
  />
);
```

## 2. **react-web-component** (Web Components)

**Best for**: Creating framework-agnostic web components

```bash
npm install react-web-component
```

**Usage**:
```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { defineWebComponent } from 'react-web-component';

const Widget = ({ name = 'Guest' }) => (
  <div style={{ padding: '1rem', border: '1px solid #ccc' }}>
    Hello, {name}!
  </div>
);

defineWebComponent('my-widget', Widget, {
  props: {
    name: 'string'
  }
});
```

**Embed code**:
```html
<script src="your-bundle.js"></script>
<my-widget name="John"></my-widget>
```

## 3. **react-shadow** (Style Isolation)

**Best for**: Widgets that need CSS isolation

```bash
npm install react-shadow
```

**Usage**:
```jsx
import React from 'react';
import root from 'react-shadow';

const styles = `
  .widget {
    padding: 1rem;
    background: #f0f0f0;
  }
`;

const Widget = () => (
  <root.div>
    <style>{styles}</style>
    <div className="widget">
      Isolated styles widget
    </div>
  </root.div>
);
```

## 4. **react-frame-component** (Iframe Embedding)

**Best for**: Complete isolation from host page

```bash
npm install react-frame-component
```

**Usage**:
```jsx
import React from 'react';
import Frame from 'react-frame-component';

const Widget = () => (
  <Frame style={{ width: '300px', height: '200px' }}>
    <h1>Widget in iframe</h1>
    <p>Completely isolated from parent page</p>
  </Frame>
);
```

## 5. **@bit/react** (Bit Components)

**Best for**: Component sharing via Bit.dev

```bash
npm install @bit/react
```

**Usage**:
1. Create your component
2. Export to Bit.dev
3. Users can install via:
```bash
npm install @bit/your-username.your-collection.widget
```

## Complete Example with react-web-component

Here's a full implementation using react-web-component:

```jsx
// widget.js
import React from 'react';
import { defineWebComponent } from 'react-web-component';

const CounterWidget = ({ initialCount = 0 }) => {
  const [count, setCount] = React.useState(Number(initialCount));
  
  return (
    <div style={{
      padding: '1rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontFamily: 'Arial'
    }}>
      <h3>Counter Widget</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
};

defineWebComponent('counter-widget', CounterWidget, {
  props: {
    initialCount: 'number'
  }
});

// Build this file and host it
```

**Embedding instructions**:
1. Host the built JS file
2. Provide this embed code:
```html
<script src="https://your-cdn.com/widget.js"></script>
<counter-widget initial-count="5"></counter-widget>
```

## Choosing the Right Approach

| Package | Isolation Level | Bundle Size | Use Case |
|---------|-----------------|-------------|----------|
| react-embed | Low | Small | Simple embeds |
| react-web-component | Medium | Medium | Reusable web components |
| react-shadow | Medium | Small | Style isolation |
| react-frame-component | High | Medium | Complete isolation |
| @bit/react | Varies | Varies | Component sharing |

For most shareable widgets, **react-web-component** provides the best balance of flexibility and isolation while maintaining React's development experience.