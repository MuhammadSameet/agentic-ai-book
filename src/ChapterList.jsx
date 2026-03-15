import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ChapterList.css';

/**
 * ChapterList component displays all chapters with titles, descriptions, and order.
 * Allows users to browse available chapters in the robotics textbook.
 */
const ChapterList = () => {
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch chapters from the API
  useEffect(() => {
    const fetchChapters = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/chapters');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setChapters(data.chapters || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchChapters();
  }, []);

  // Handle loading state
  if (loading) {
    return (
      <div className="chapter-list-container">
        <h2>Loading chapters...</h2>
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="chapter-list-container">
        <h2>Error loading chapters</h2>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="chapter-list-container">
      <h2>Robotics Textbook Chapters</h2>
      <p>Select a chapter to view its modules:</p>

      {chapters.length === 0 ? (
        <p>No chapters available yet.</p>
      ) : (
        <ul className="chapter-list">
          {chapters.map((chapter) => (
            <li key={chapter.id} className="chapter-item">
              <div className="chapter-header">
                <h3 className="chapter-title">
                  {chapter.order}. {chapter.title}
                </h3>
                <span className="chapter-order-badge">{chapter.order}</span>
              </div>
              <p className="chapter-description">{chapter.description}</p>

              {/* Link to chapter details using React Router */}
              <Link to={`/chapter/${chapter.id}`} className="view-modules-btn">
                View Modules ({chapter.modules_count || 0})
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ChapterList;