import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import TodayPage from './sections/Today/TodayPage'
import TraysPage from './sections/Trays/TraysPage'
import BalconyPage from './sections/Balcony/BalconyPage'
import PlantsPage from './sections/Plants/PlantsPage'
import SeasonPage from './sections/Season/SeasonPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/today" replace />} />
        <Route path="/today" element={<TodayPage />} />
        <Route path="/trays" element={<TraysPage />} />
        <Route path="/balcony" element={<BalconyPage />} />
        <Route path="/plants" element={<PlantsPage />} />
        <Route path="/season" element={<SeasonPage />} />
      </Routes>
    </Layout>
  )
}

export default App
