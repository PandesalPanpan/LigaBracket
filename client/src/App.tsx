import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import CreatePage from './pages/CreatePage';
import BracketPage from './pages/BracketPage';
import HistoryPage from './pages/HistoryPage';
import LivePage from './pages/LivePage';
import PredictPage from './pages/PredictPage';
import EmbedPage from './pages/EmbedPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="create" element={<CreatePage />} />
        <Route path="tournament/:id" element={<BracketPage />} />
        <Route path="history" element={<HistoryPage />} />
      </Route>
      <Route path="/live/:slug" element={<LivePage />} />
      <Route path="/live/:slug/predict" element={<PredictPage />} />
      <Route path="/embed/:slug" element={<EmbedPage />} />
    </Routes>
  );
}
