import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import './ModuleList.css';

/**
 * ModuleList component displays modules within a selected chapter.
 * Shows module details including difficulty and estimated time.
 */
const ModuleList = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id: chapterId } = useParams();

  // Fetch modules for the given chapter from the API
  useEffect(() => {
    if (!chapterId) return;

    const fetchModules = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/chapters/${chapterId}/modules`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setModules(data.modules || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, [chapterId]);

  // Handle loading state
  if (loading) {
    return (
      <div className="module-list-container">
        <h2>Loading modules...</h2>
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="module-list-container">
        <h2>Error loading modules</h2>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="module-list-container">
      <h2>Modules in Chapter {chapterId}</h2>
      <p>Select a module to read its content:</p>

      {modules.length === 0 ? (
        <p>No modules available for this chapter yet.</p>
      ) : (
        <ul className="module-list">
          {modules.map((module) => (
            <li key={module.id} className="module-item">
              <div className="module-header">
                <h3 className="module-title">{module.title}</h3>

                {/* Difficulty badge */}
                <span className={`difficulty-badge difficulty-${module.difficulty}`}>
                  {module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1)}
                </span>
              </div>

              <div className="module-meta">
                <span className="estimated-time">
                  ⏱️ {module.estimated_time} min
                </span>
              </div>

              {/* Learning objectives preview */}
              <p className="module-objectives-preview">
                <strong>Learning Objectives:</strong> {module.learning_objectives.substring(0, 100)}...
              </p>

              {/* Link to view module content using React Router */}
              <Link to={`/module/${module.id}`} className="read-module-btn">
                Read Module
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ModuleList;