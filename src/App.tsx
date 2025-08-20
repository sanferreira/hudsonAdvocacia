import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importe suas páginas
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import AreasPage from './pages/PracticeAreas';
import NewsPage from './pages/News';
import ContactPage from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="/areas-de-atuacao" element={<AreasPage />} />
        <Route path="/noticias" element={<NewsPage />} />
        <Route path="/contato" element={<ContactPage />} />
        {/* Você pode adicionar uma rota para página não encontrada (404) aqui se quiser */}
      </Routes>
    </Router>
  );
}

export default App;