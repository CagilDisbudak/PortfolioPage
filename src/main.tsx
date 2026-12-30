import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/mona-sans/wdth.css';
import './site.css';
import { Page } from './pages';

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <Page page={root.dataset.page ?? ''} />
  </React.StrictMode>
);

// The build writes the finished HTML into #root (scripts/prerender.mjs); the dev server does not.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
