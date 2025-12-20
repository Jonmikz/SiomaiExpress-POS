
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log("Siomai Express POS: Booting...");

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Siomai Express POS: Root element '#root' not found in DOM.");
} else {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log("Siomai Express POS: Application mounted successfully.");
  } catch (error) {
    console.error("Siomai Express POS: Error during initial render:", error);
  }
}
