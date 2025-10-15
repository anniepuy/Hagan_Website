import React, { useEffect } from 'react';
import './Blog.css';

function Blog() {
  useEffect(() => {
    // Redirect to Substack
    window.location.href = 'https://annhagan.substack.com';
  }, []);

  return (
    <div className="blog">
      <div className="blog-header">
        <h1 className="blog-title">Redirecting to Blog...</h1>
        <p className="blog-subtitle">Taking you to my Substack</p>
      </div>
      <div className="blog-container">
        <div className="redirect-message">
          <p>If you're not redirected automatically, <a href="https://annhagan.substack.com" className="substack-link">click here</a>.</p>
        </div>
      </div>
    </div>
  );
}

export default Blog;

