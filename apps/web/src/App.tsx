import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { StudentsList } from './pages/StudentsList';
import { WorkoutBuilder } from './pages/WorkoutBuilder';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="students" element={<StudentsList />} />
          <Route path="builder" element={<WorkoutBuilder />} />
          {/* Placeholder for settings */}
          <Route path="settings" element={<div style={{ padding: '2rem' }}><h2>Configurações em breve</h2></div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
