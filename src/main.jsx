import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './assets/css/main.css'
import TimeAgo from 'javascript-time-ago';

import en from 'javascript-time-ago/locale/en';
// Change react time ago language
TimeAgo.addDefaultLocale(en);
TimeAgo.addLocale(en);

ReactDOM.createRoot(document.getElementById('root')).render(
    <App />
)
