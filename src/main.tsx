import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { loader } from '@/loaders/exchangeRateLoader';

import App from '@/App.tsx';
import '@/styles/app.css';
import { Loading, ErrorBoundary } from './components';

const router = createBrowserRouter([
  {
    path: '/',
    loader,
    Component: App,
    HydrateFallback: Loading,
    errorElement: <ErrorBoundary />,
  },
]);

const rootElement = document.getElementById('root');

createRoot(rootElement!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
