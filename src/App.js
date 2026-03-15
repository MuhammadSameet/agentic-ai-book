import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ChapterList from './ChapterList';
import ModuleList from './ModuleList';
import ModuleReader from './ModuleReader';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ChapterList />} />
          <Route path="/chapters" element={<ChapterList />} />
          <Route path="/chapter/:id" element={<ModuleList />} />
          <Route path="/module/:id" element={<ModuleReader />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
