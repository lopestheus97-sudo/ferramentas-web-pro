import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';

// Páginas da Aplicação
import { Home } from './pages/Home/Home';
import { Catalog } from './pages/Catalog/Catalog';
import { ProductDetail } from './pages/ProductDetail/ProductDetail';
import { Booking } from './pages/Booking/Booking';
import { MyBookings } from './pages/MyBookings/MyBookings';
import { NotFound } from './pages/NotFound/NotFound';

/**
 * Componente utilitário que restaura o scroll para o topo a cada mudança de rota
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ScrollToTop />
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Página 1: Página Inicial */}
            <Route path="/" element={<Home />} />

            {/* Página 2: Catálogo de Serviços / Produtos */}
            <Route path="/produtos" element={<Catalog />} />

            {/* Página 3: Detalhes do Produto / Serviço (com parâmetro :id) */}
            <Route path="/produtos/:id" element={<ProductDetail />} />

            {/* Página 4: Agendamento de Locação / Reserva */}
            <Route path="/agendamento" element={<Booking />} />
            <Route path="/agendamento/:servicoId" element={<Booking />} />

            {/* Página 5: Painel de Minhas Reservas / Histórico */}
            <Route path="/meus-agendamentos" element={<MyBookings />} />

            {/* Rota 404: Tratamento para URLs inexistentes */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
