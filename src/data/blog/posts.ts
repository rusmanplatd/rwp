export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "getting-started-with-react-hooks",
    title: "Getting Started with React Hooks",
    date: "2023-06-15",
    author: "John Doe",
    excerpt: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
    content: `
# Getting Started with React Hooks

React Hooks were introduced in React 16.8 as a way to use state and other React features without writing a class. They allow you to "hook into" React state and lifecycle features from function components.

## Why Hooks?

Before Hooks, if you needed state in a component, you had to use a class component. This led to complex component hierarchies and made it difficult to reuse stateful logic between components.

Hooks solve these problems by:

- Allowing you to reuse stateful logic without changing your component hierarchy
- Organizing related code together in a single component
- Using functions instead of classes (which can be confusing with 'this')

## Basic Hooks

### useState

The \`useState\` hook lets you add state to functional components:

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

### useEffect

The \`useEffect\` hook lets you perform side effects in function components:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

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

### useContext

The \`useContext\` hook lets you subscribe to React context without introducing nesting:

\`\`\`jsx
import React, { useContext } from 'react';
import { ThemeContext } from './theme-context';

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      I am styled by theme context!
    </button>
  );
}
\`\`\`

## Custom Hooks

One of the best features of Hooks is that you can create your own to extract component logic into reusable functions.

\`\`\`jsx
import { useState, useEffect } from 'react';

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return width;
}

function MyResponsiveComponent() {
  const width = useWindowWidth();
  return (
    <div>
      {width > 768 ? 'Desktop' : 'Mobile'} view
    </div>
  );
}
\`\`\`

## Rules of Hooks

There are two important rules to follow when using Hooks:

1. Only call Hooks at the top level (not inside loops, conditions, or nested functions)
2. Only call Hooks from React function components or custom Hooks

Following these rules ensures that Hooks work correctly and maintain their state between renders.

## Conclusion

React Hooks provide a more direct API to React concepts you already know: props, state, context, refs, and lifecycle. They make it easier to reuse stateful logic between components and make your code more readable and maintainable.

Start by replacing class components with function components using Hooks, and you'll quickly see the benefits in your React applications.
    `,
    coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "JavaScript", "Web Development", "Frontend"],
    readTime: "5 min"
  },
  {
    id: "2",
    slug: "building-restful-apis-with-node-express",
    title: "Building RESTful APIs with Node.js and Express",
    date: "2023-07-22",
    author: "Jane Smith",
    excerpt: "Learn how to create robust and scalable RESTful APIs using Node.js and Express framework.",
    content: `
# Building RESTful APIs with Node.js and Express

RESTful APIs are the backbone of modern web applications, allowing frontend and backend systems to communicate efficiently. In this guide, we'll explore how to build a robust API using Node.js and Express.

## What is REST?

REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP requests to perform CRUD operations (Create, Read, Update, Delete) on resources, which are represented as URLs.

## Setting Up Your Project

First, let's set up a new Node.js project:

\`\`\`bash
mkdir express-api
cd express-api
npm init -y
npm install express mongoose dotenv
\`\`\`

Create an \`index.js\` file:

\`\`\`javascript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
\`\`\`

## Creating API Routes

Let's create routes for a simple user management API:

\`\`\`javascript
// User routes
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

// Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Get single user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Create user
app.post('/api/users', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  users.push(user);
  res.status(201).json(user);
});

// Update user
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  user.name = req.body.name;
  user.email = req.body.email;
  
  res.json(user);
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'User not found' });
  
  const deletedUser = users.splice(index, 1);
  res.json(deletedUser[0]);
});
\`\`\`

## Adding MongoDB Integration

For a real-world application, you'll want to use a database. Let's integrate MongoDB using Mongoose:

\`\`\`javascript
const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// User model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Create user with MongoDB
app.post('/api/users', async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email
    });
    
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all users from MongoDB
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
\`\`\`

## Best Practices for RESTful APIs

1. **Use HTTP methods appropriately**:
   - GET for retrieving data
   - POST for creating data
   - PUT/PATCH for updating data
   - DELETE for removing data

2. **Use proper HTTP status codes**:
   - 200: Success
   - 201: Created
   - 400: Bad Request
   - 401: Unauthorized
   - 404: Not Found
   - 500: Server Error

3. **Version your API**: Include version information in the URL (e.g., /api/v1/users)

4. **Implement authentication**: Use JWT, OAuth, or API keys

5. **Add validation**: Validate all inputs to prevent security issues

6. **Use error handling middleware**:

\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});
\`\`\`

## Conclusion

Building RESTful APIs with Node.js and Express provides a flexible and powerful way to create backend services for your applications. By following REST principles and best practices, you can create APIs that are maintainable, scalable, and easy to use.

Remember to implement proper error handling, validation, and authentication to ensure your API is secure and robust.
    `,
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    tags: ["Node.js", "Express", "API", "Backend", "JavaScript"],
    readTime: "7 min"
  },
  {
    id: "3",
    slug: "introduction-to-tailwind-css",
    title: "Introduction to Tailwind CSS",
    date: "2023-08-10",
    author: "Mark Johnson",
    excerpt: "Discover how Tailwind CSS can revolutionize your frontend development workflow with its utility-first approach.",
    content: `
# Introduction to Tailwind CSS

Tailwind CSS has gained immense popularity in recent years as a utility-first CSS framework. Unlike traditional frameworks like Bootstrap or Foundation, Tailwind doesn't provide pre-designed components. Instead, it offers low-level utility classes that let you build completely custom designs without leaving your HTML.

## Why Tailwind CSS?

Traditional CSS frameworks often force you into their design patterns, making it difficult to create unique interfaces. Tailwind takes a different approach:

- **Utility-First**: Apply styles directly in your markup with utility classes
- **Highly Customizable**: Easily extend or modify the default configuration
- **Responsive Design**: Built-in responsive modifiers make mobile-first design simple
- **Component Extraction**: Extract repeated patterns into components or custom classes
- **Optimized for Production**: Automatically removes unused CSS in production builds

## Getting Started

Install Tailwind CSS in your project:

\`\`\`bash
npm install tailwindcss
npx tailwindcss init
\`\`\`

Configure your template paths in \`tailwind.config.js\`:

\`\`\`javascript
module.exports = {
  content: [
    './src/**/*.{html,js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
\`\`\`

Create a CSS file that includes Tailwind's directives:

\`\`\`css
@tailwind base;
@tailwind components;
@tailwind utilities;
\`\`\`

## Basic Usage

Tailwind provides utility classes for nearly everything:

### Typography

\`\`\`html
<h1 class="text-3xl font-bold text-blue-600">Hello World</h1>
<p class="text-gray-700 text-lg leading-relaxed">
  This is a paragraph with Tailwind styling.
</p>
\`\`\`

### Spacing and Layout

\`\`\`html
<div class="p-6 m-4 space-y-4">
  <div class="flex justify-between items-center">
    <span>Left</span>
    <span>Right</span>
  </div>
</div>
\`\`\`

### Colors

\`\`\`html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Click Me
</button>
\`\`\`

### Responsive Design

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div class="bg-gray-200 p-4">Item 1</div>
  <div class="bg-gray-300 p-4">Item 2</div>
  <div class="bg-gray-400 p-4">Item 3</div>
</div>
\`\`\`

## Creating Custom Components

While Tailwind is utility-first, you can extract repeated patterns into components or custom classes:

Using CSS:

\`\`\`css
@layer components {
  .btn-primary {
    @apply py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75;
  }
}
\`\`\`

Using JavaScript components (React example):

\`\`\`jsx
function Button({ children }) {
  return (
    <button className="py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
      {children}
    </button>
  );
}
\`\`\`

## Dark Mode

Tailwind makes implementing dark mode simple:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class', // or 'media' for OS preference
  // ...
}
\`\`\`

\`\`\`html
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  This text changes color in dark mode!
</div>
\`\`\`

## Customizing Tailwind

You can extend or override Tailwind's default configuration:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#FFEDD5',
          DEFAULT: '#F97316',
          dark: '#C2410C',
        }
      },
      fontFamily: {
        headline: ['Montserrat', 'sans-serif'],
      }
    }
  }
}
\`\`\`

## Best Practices

1. **Extract components** for repeated patterns
2. **Use consistent spacing** with Tailwind's spacing scale
3. **Leverage Tailwind plugins** for additional functionality
4. **Organize complex classes** with @apply or components
5. **Use PurgeCSS** (built into Tailwind v2+) to minimize file size

## Conclusion

Tailwind CSS provides a refreshing approach to styling web applications. Its utility-first methodology allows for rapid development without sacrificing customization. By composing small, single-purpose classes, you can build complex components while maintaining complete control over your design.

As you become more familiar with Tailwind's utility classes, you'll find that you can build interfaces faster and with more consistency than traditional CSS approaches.
    `,
    coverImage: "https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?q=80&w=1000&auto=format&fit=crop",
    tags: ["CSS", "Tailwind", "Frontend", "Web Development"],
    readTime: "6 min"
  }
];

// Function to get a blog post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

// Function to get all blog posts
export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

// Function to get recent posts (limited number)
export function getRecentPosts(count: number = 3): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

// Function to get posts by tag
export function getPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter(post => post.tags.includes(tag));
} 