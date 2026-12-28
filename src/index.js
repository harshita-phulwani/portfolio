import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ContentProvider } from './content';
import countVisit from './countVisit';
import './index.css';

// Loaded only on /admin, so visitors never download it.
const Admin = lazy(() => import('./admin/Admin'));
const isAdmin = /^\/admin\/?$/.test(window.location.pathname);

if (!isAdmin) countVisit();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  isAdmin
    ? <Suspense fallback={null}><Admin /></Suspense>
    : <ContentProvider><App /></ContentProvider>
);
