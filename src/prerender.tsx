import React from 'react';
import { renderToString } from 'react-dom/server';
import { Page } from './pages';

export const render = (page: string) =>
  renderToString(
    <React.StrictMode>
      <Page page={page} />
    </React.StrictMode>
  );
