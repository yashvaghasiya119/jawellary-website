import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import JewelleryPage from './pages/JewelleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-brand-light">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jewellery" element={<JewelleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const AppWrapper: React.FC = () => (
    <HashRouter>
        <App/>
    </HashRouter>
);

export default AppWrapper;