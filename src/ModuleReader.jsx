import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import './ModuleReader.css';

/**
 * ModuleReader component displays module content with proper markdown formatting,
 * learning objectives, and difficulty indicators.
 */
const ModuleReader = () => {
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id: moduleId } = useParams();

  // Fetch module content from the API
  useEffect(() => {
    if (!moduleId) return;

    const fetchModule = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/modules/${moduleId}/with_chapter_info`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setModule(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchModule();
  }, [moduleId]);

  // Handle loading state
  if (loading) {
    return (
      <div className="module-reader-container">
        <h2>Loading module...</h2>
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="module-reader-container">
        <h2>Error loading module</h2>
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="module-reader-container">
        <h2>Module not found</h2>
        <p>The requested module could not be found.</p>
      </div>
    );
  }

  return (
    <div className="module-reader-container">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs">
        <Link to="/">Home</Link> &gt;
        <Link to={`/chapter/${module.chapter_id}`}>Chapter {module.chapter_id}</Link> &gt;
        <span>{module.title}</span>
      </nav>

      {/* Module header */}
      <header className="module-header">
        <h1 className="module-title">{module.title}</h1>

        <div className="module-meta">
          <div className="module-details">
            <span className="chapter-title">Chapter: {module.chapter_title}</span>

            <span className={`difficulty-badge difficulty-${module.difficulty}`}>
              {module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1)}
            </span>

            <span className="estimated-time">
              ⏱️ Estimated time: {module.estimated_time} minutes
            </span>
          </div>
        </div>
      </header>

      {/* Learning objectives */}
      <section className="learning-objectives">
        <h2>Learning Objectives</h2>
        <div className="objectives-content">
          <ReactMarkdown>{module.learning_objectives}</ReactMarkdown>
        </div>
      </section>

      {/* Module content */}
      <section className="module-content">
        <h2>Content</h2>
        <div className="content-body">
          <ReactMarkdown>{module.content}</ReactMarkdown>
        </div>
      </section>

      {/* Navigation buttons */}
      <footer className="module-navigation">
        <Link to={`/chapter/${module.chapter_id}`} className="btn btn-secondary">
          ← Back to Chapter
        </Link>
        <button className="btn btn-primary" onClick={() => window.print()}>
          Print
        </button>
      </footer>
    </div>
  );
};

export default ModuleReader;