import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import AdminApp from './admin/AdminApp';
import './index.css';

function AdminAppWrapper() {
  return (
    <Router>
      <AdminApp />
    </Router>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AdminAppWrapper />
  </StrictMode>
);
