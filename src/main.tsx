import React from 'react';
import { createRoot } from 'react-dom/client';
import '@relation-graph/react/style.css';
import App from './App';
import './style.css';

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

