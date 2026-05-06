

import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    excerpt: "Learn the basics of React and how to build your first component.",
    date: "2024-01-15",
    author: "John Doe"
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    excerpt: "Deep dive into useState, useEffect, and other essential React hooks.",
    date: "2024-01-20",
    author: "Jane Smith"
  },
  {
    id: 3,
    title: "React Router Explained",
    excerpt: "Master client-side routing in React applications with React Router.",
    date: "2024-01-25",
    author: "Mike Johnson"
  },
  {
    id: 4,
    title: "Styling React Components",
    excerpt: "Different approaches to styling your React components effectively.",
    date: "2024-02-01",
    author: "Sarah Wilson"
  }
];

function BlogList() {
  return (
    <div className="blog-list">
      <h1>Latest Blog Posts</h1>
      <div className="posts-grid">
        {blogPosts.map(post => (
          <article key={post.id} className="post-card">
            <h2 className="post-title">
              <Link to={`/post/${post.id}`}>{post.title}</Link>
            </h2>
            <p className="post-meta">
              By {post.author} on {new Date(post.date).toLocaleDateString()}
            </p>
            <p className="post-excerpt">{post.excerpt}</p>
            <Link to={`/post/${post.id}`} className="read-more">
              Read More
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export default BlogList;
