import React, { useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const fullPosts = {
  1: {
    title: "Getting Started with React",
    content: `React is a JavaScript library for building user interfaces. It was developed by Facebook and has become one of the most popular frontend frameworks.

## What is React?

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components".

## Key Features

- **Component-Based**: Build encapsulated components that manage their own state.
- **Declarative**: React makes it painless to create interactive UIs.
- **Learn Once, Write Anywhere**: Build mobile apps with React Native.

## Getting Started

To get started with React, you'll need Node.js installed on your machine. Then you can create a new React app using Create React App:

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

## Your First Component

Here's a simple React component:

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
\`\`\`

This component takes a "name" prop and renders a greeting. You can use it like this:

\`\`\`jsx
<Welcome name="World" />
\`\`\`

## Conclusion

React is a powerful tool for building modern web applications. Start with the basics and gradually explore more advanced concepts like hooks, context, and state management.`,
    date: "2024-01-15",
    author: "John Doe"
  },
  2: {
    title: "Understanding React Hooks",
    content: `React Hooks revolutionized the way we write React components. They allow you to use state and other React features in functional components.

## What are Hooks?

Hooks are functions that let you "hook into" React state and lifecycle features from function components. They don't work inside classes.

## useState Hook

The useState hook lets you add React state to functional components:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## useEffect Hook

The useEffect hook lets you perform side effects in functional components:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(seconds => seconds + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <div>Timer: {seconds}s</div>;
}
\`\`\`

## Custom Hooks

You can build your own hooks to share stateful logic between components:

\`\`\`jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  return { count, increment, decrement };
}
\`\`\`

## Rules of Hooks

1. Only call hooks at the top level
2. Only call hooks from React functions

## Conclusion

Hooks make React components more reusable and easier to understand. Start with useState and useEffect, then explore other hooks as needed.`,
    date: "2024-01-20",
    author: "Jane Smith"
  },
  3: {
    title: "React Router Explained",
    content: `React Router is the standard routing library for React. It enables navigation among different components in a React application.

## Installation

Install React Router using npm:

\`\`\`bash
npm install react-router-dom
\`\`\`

## Basic Setup

Here's how to set up basic routing:

\`\`\`jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
\`\`\`

## Navigation

Use the Link component for navigation:

\`\`\`jsx
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
\`\`\`

## Dynamic Routes

You can create dynamic routes with parameters:

\`\`\`jsx
<Route path="/users/:id" element={<UserProfile />} />
\`\`\`

Access parameters in your component:

\`\`\`jsx
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { id } = useParams();
  return <div>User Profile: {id}</div>;
}
\`\`\`

## Nested Routes

React Router supports nested routing:

\`\`\`jsx
<Route path="/dashboard" element={<Dashboard />}>
  <Route path="settings" element={<Settings />} />
  <Route path="profile" element={<Profile />} />
</Route>
\`\`\`

## Conclusion

React Router provides powerful routing capabilities for React applications. Master these basics to build complex single-page applications.`,
    date: "2024-01-25",
    author: "Mike Johnson"
  },
  4: {
    title: "Styling React Components",
    content: `There are multiple ways to style React components. Let's explore the most popular approaches.

## CSS Stylesheets

The traditional approach using CSS files:

\`\`\`jsx
import './Button.css';

function Button() {
  return <button className="btn">Click me</button>;
}
\`\`\`

\`\`\`css
/* Button.css */
.btn {
  background-color: blue;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
}
\`\`\`

## Inline Styles

React supports inline styling with JavaScript objects:

\`\`\`jsx
function Button() {
  const buttonStyle = {
    backgroundColor: 'blue',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px'
  };

  return <button style={buttonStyle}>Click me</button>;
}
\`\`\`

## CSS Modules

CSS Modules provide locally scoped CSS:

\`\`\`jsx
import styles from './Button.module.css';

function Button() {
  return <button className={styles.btn}>Click me</button>;
}
\`\`\`

\`\`\`css
/* Button.module.css */
.btn {
  background-color: blue;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
}
\`\`\`

## Styled Components

Styled Components allow you to write CSS in JavaScript:

\`\`\`jsx
import styled from 'styled-components';

const StyledButton = styled.button\`
  background-color: blue;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;

  &:hover {
    background-color: darkblue;
  }
\`;

function Button() {
  return <StyledButton>Click me</StyledButton>;
}
\`\`\`

## Tailwind CSS

Tailwind provides utility-first CSS classes:

\`\`\`jsx
function Button() {
  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
      Click me
    </button>
  );
}
\`\`\`

## Choosing the Right Approach

- **CSS Stylesheets**: Good for traditional developers
- **Inline Styles**: Quick prototyping and dynamic styles
- **CSS Modules**: Prevents class name collisions
- **Styled Components**: Component-scoped styles with CSS-in-JS
- **Tailwind CSS**: Rapid development with utility classes

## Conclusion

Choose the styling approach that best fits your project needs and team preferences. Each method has its strengths and use cases.`,
    date: "2024-02-01",
    author: "Sarah Wilson"
  }
};

function BlogPost() {
  const { id } = useParams();
  const postRef = useRef(null);
  
  const post = fullPosts[id];

  useEffect(() => {
    if (postRef.current) {
      postRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  if (!post) {
    return (
      <div className="blog-post">
        <h1>Post Not Found</h1>
        <p>The post you're looking for doesn't exist.</p>
        <Link to="/" className="back-link">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="blog-post" ref={postRef}>
      <article className="post-content">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>By {post.author}</span>
          <span>{new Date(post.date).toLocaleDateString()}</span>
        </div>
        <div className="post-body">
          {post.content.split('\n').map((paragraph, index) => {
            if (paragraph.startsWith('##')) {
              return <h2 key={index}>{paragraph.replace('##', '').trim()}</h2>;
            } else if (paragraph.startsWith('#')) {
              return <h3 key={index}>{paragraph.replace('#', '').trim()}</h3>;
            } else if (paragraph.startsWith('```')) {
              return null;
            } else if (paragraph.includes('`') && paragraph.includes('jsx')) {
              return null;
            } else if (paragraph.includes('`') && paragraph.includes('bash')) {
              return null;
            } else if (paragraph.includes('`') && paragraph.includes('css')) {
              return null;
            } else if (paragraph.trim() === '') {
              return <br key={index} />;
            } else {
              return <p key={index}>{paragraph}</p>;
            }
          })}
        </div>
        <Link to="/" className="back-link">Back to Home</Link>
      </article>
    </div>
  );
}

export default BlogPost;
