import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// 1. Creamos la raíz apuntando al div con id 'root'
const root = ReactDOM.createRoot(document.getElementById('root'));

// 2. Usamos el método .render() sobre esa raíz
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);