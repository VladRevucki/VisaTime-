import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../widgets/main-layout/index.js';
import Loader from '../shared/ui/Loader/index.js';

const HomePage = lazy(() => import('../pages/home/index.js'));
const AboutPage = lazy(() => import('../pages/about/index.js'));
const ContactsPage = lazy(() => import('../pages/contacts/index.js'));
const DirectionsPage = lazy(() => import('../pages/directions/index.js'));
const DirectionDetailPage = lazy(
  () => import('../pages/direction-detail/index.js'),
);
const NotFoundPage = lazy(() => import('../pages/not-found/index.js'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactsPage />} />
            <Route path="directions" element={<DirectionsPage />} />
            <Route path="directions/:slug" element={<DirectionDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
