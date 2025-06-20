import type { I18nBlogPost } from '../types';

export const creatingTodoAppReactPost: I18nBlogPost = {
    id: "creating-todo-app-react",
    slug: "creating-todo-app-react",
    translations: {
        en: {
            title: "Creating a Todo List App in React",
            excerpt: "Learn how to build a simple yet functional Todo List application using React and TypeScript with state management.",
            content: `
# Creating a Todo List App in React

Building a Todo List app is a great way to learn React fundamentals. In this tutorial, we'll create a fully functional Todo app with React and TypeScript that allows users to add, toggle, and delete tasks.

## Setting Up the Project

First, let's set up our project. You can use Create React App with TypeScript template:

\`\`\`bash
npx create-react-app todo-app --template typescript
cd todo-app
\`\`\`

Or if you're using Vite (which is faster):

\`\`\`bash
npm create vite@latest todo-app -- --template react-ts
cd todo-app
npm install
\`\`\`

## Defining the Todo Interface

Let's start by defining what a Todo item looks like:

\`\`\`typescript
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
\`\`\`

## Creating the Todo Component

Now, let's create our Todo component:

\`\`\`tsx
import React, { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>Todo List</h1>
      
      <div className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <div>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className={todo.completed ? 'completed' : ''}>
                {todo.text}
              </span>
            </div>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
      
      <div className="todo-stats">
        {todos.length === 0 ? (
          'No todos yet. Add one above!'
        ) : (
          \`\${todos.filter(t => t.completed).length} of \${todos.length} tasks completed\`
        )}
      </div>
    </div>
  );
};

export default TodoApp;
\`\`\`

## Understanding the Code

Let's break down what's happening in our component:

### State Management

We're using two state variables:
- \`todos\`: An array of Todo objects
- \`inputValue\`: The text entered in the input field

\`\`\`typescript
const [todos, setTodos] = useState<Todo[]>([]);
const [inputValue, setInputValue] = useState('');
\`\`\`

### Core Functions

1. **Adding Todos**: The \`addTodo\` function creates a new Todo object and adds it to our array:

\`\`\`typescript
const addTodo = () => {
  if (inputValue.trim()) {
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  }
};
\`\`\`

2. **Toggling Completion**: The \`toggleTodo\` function marks a todo as completed or incomplete:

\`\`\`typescript
const toggleTodo = (id: number) => {
  setTodos(
    todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
};
\`\`\`

3. **Deleting Todos**: The \`deleteTodo\` function removes a todo from the list:

\`\`\`typescript
const deleteTodo = (id: number) => {
  setTodos(todos.filter(todo => todo.id !== id));
};
\`\`\`

## Adding Styling

To make our Todo app look better, let's add some CSS. Create a file called \`Todo.css\`:

\`\`\`css
.todo-app {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  background-color: white;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.todo-form {
  display: flex;
  margin-bottom: 20px;
}

.todo-form input {
  flex: 1;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
}

.todo-form button {
  padding: 10px 15px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 16px;
}

.todo-list {
  list-style-type: none;
  padding: 0;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item input[type="checkbox"] {
  margin-right: 10px;
}

.completed {
  text-decoration: line-through;
  color: #888;
}

.todo-item button {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.todo-stats {
  margin-top: 20px;
  text-align: center;
  color: #666;
  font-size: 14px;
}
\`\`\`

Then import it in your component:

\`\`\`typescript
import React, { useState } from 'react';
import './Todo.css';
// Rest of the component code
\`\`\`

## Using TailwindCSS (Alternative)

If you're using TailwindCSS, you can style your component directly with utility classes:

\`\`\`tsx
<div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
  <h1 className="text-2xl font-bold mb-4">Todo List</h1>
  
  <div className="flex mb-4">
    <input
      type="text"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      className="flex-1 p-2 border border-gray-300 rounded-l"
      placeholder="Add a new todo"
      onKeyPress={(e) => e.key === 'Enter' && addTodo()}
    />
    <button 
      onClick={addTodo}
      className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
    >
      Add
    </button>
  </div>
  
  <ul className="space-y-2">
    {todos.map(todo => (
      <li 
        key={todo.id} 
        className="flex items-center justify-between p-2 border border-gray-200 rounded"
      >
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="mr-2"
          />
          <span className={todo.completed ? 'line-through text-gray-500' : ''}>
            {todo.text}
          </span>
        </div>
        <button 
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </li>
    ))}
  </ul>
  
  <div className="mt-4 text-sm text-gray-500">
    {todos.length === 0 ? (
      'No todos yet. Add one above!'
    ) : (
      \`\${todos.filter(t => t.completed).length} of \${todos.length} tasks completed\`
    )}
  </div>
</div>
\`\`\`

## Adding Local Storage Persistence

To make our Todo app more useful, let's add local storage so todos persist between page refreshes:

\`\`\`tsx
import React, { useState, useEffect } from 'react';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    // Load todos from localStorage on initial render
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState('');

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Rest of the component code remains the same
  // ...
};
\`\`\`

## Adding Filtering Functionality

Let's enhance our Todo app with the ability to filter todos by their completion status:

\`\`\`tsx
type FilterStatus = 'all' | 'active' | 'completed';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');

  // Filter todos based on the selected filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });

  // Add the filter buttons to the UI
  return (
    <div className="todo-app">
      {/* Rest of the component remains the same */}
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          {/* Todo items */}
        ))}
      </ul>
    </div>
  );
};
\`\`\`

## Conclusion

Congratulations! You've built a fully functional Todo List application with React and TypeScript. This project demonstrates several important React concepts:

1. **State Management** with useState
2. **Side Effects** with useEffect
3. **TypeScript Integration** for type safety
4. **Conditional Rendering** for UI elements
5. **Event Handling** for user interactions
6. **Local Storage** for data persistence

You can extend this application further by:

- Adding categories or tags for todos
- Implementing drag-and-drop reordering
- Creating due dates and reminders
- Adding user authentication to sync todos across devices

The Todo app is a classic project that helps solidify your understanding of React fundamentals while building something practical that you can actually use in your daily life.
        `
        },
        id: {
            title: "Membuat Aplikasi Daftar Tugas dengan React",
            excerpt: "Pelajari cara membangun aplikasi Daftar Tugas (Todo List) yang sederhana namun fungsional menggunakan React dan TypeScript dengan manajemen state.",
            content: `
# Membuat Aplikasi Daftar Tugas dengan React

Membangun aplikasi Daftar Tugas (Todo List) adalah cara yang bagus untuk mempelajari dasar-dasar React. Dalam tutorial ini, kita akan membuat aplikasi Todo yang berfungsi penuh dengan React dan TypeScript yang memungkinkan pengguna untuk menambahkan, menandai, dan menghapus tugas.

## Menyiapkan Proyek

Pertama, mari siapkan proyek kita. Anda dapat menggunakan Create React App dengan template TypeScript:

\`\`\`bash
npx create-react-app todo-app --template typescript
cd todo-app
\`\`\`

Atau jika Anda menggunakan Vite (yang lebih cepat):

\`\`\`bash
npm create vite@latest todo-app -- --template react-ts
cd todo-app
npm install
\`\`\`

## Mendefinisikan Interface Todo

Mari mulai dengan mendefinisikan seperti apa item Todo:

\`\`\`typescript
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
\`\`\`

## Membuat Komponen Todo

Sekarang, mari buat komponen Todo kita:

\`\`\`tsx
import React, { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>Daftar Tugas</h1>
      
      <div className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Tambahkan tugas baru"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Tambah</button>
      </div>
      
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <div>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className={todo.completed ? 'completed' : ''}>
                {todo.text}
              </span>
            </div>
            <button onClick={() => deleteTodo(todo.id)}>Hapus</button>
          </li>
        ))}
      </ul>
      
      <div className="todo-stats">
        {todos.length === 0 ? (
          'Belum ada tugas. Tambahkan di atas!'
        ) : (
          \`\${todos.filter(t => t.completed).length} dari \${todos.length} tugas selesai\`
        )}
      </div>
    </div>
  );
};

export default TodoApp;
\`\`\`

## Memahami Kode

Mari kita uraikan apa yang terjadi dalam komponen kita:

### Manajemen State

Kita menggunakan dua variabel state:
- \`todos\`: Array dari objek Todo
- \`inputValue\`: Teks yang dimasukkan di kolom input

\`\`\`typescript
const [todos, setTodos] = useState<Todo[]>([]);
const [inputValue, setInputValue] = useState('');
\`\`\`

### Fungsi Utama

1. **Menambahkan Todo**: Fungsi \`addTodo\` membuat objek Todo baru dan menambahkannya ke array kita:

\`\`\`typescript
const addTodo = () => {
  if (inputValue.trim()) {
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  }
};
\`\`\`

2. **Menandai Selesai**: Fungsi \`toggleTodo\` menandai todo sebagai selesai atau belum selesai:

\`\`\`typescript
const toggleTodo = (id: number) => {
  setTodos(
    todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
};
\`\`\`

3. **Menghapus Todo**: Fungsi \`deleteTodo\` menghapus todo dari daftar:

\`\`\`typescript
const deleteTodo = (id: number) => {
  setTodos(todos.filter(todo => todo.id !== id));
};
\`\`\`

## Menambahkan Styling

Untuk membuat aplikasi Todo kita terlihat lebih baik, mari tambahkan beberapa CSS. Buat file bernama \`Todo.css\`:

\`\`\`css
.todo-app {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  background-color: white;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.todo-form {
  display: flex;
  margin-bottom: 20px;
}

.todo-form input {
  flex: 1;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
}

.todo-form button {
  padding: 10px 15px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 16px;
}

.todo-list {
  list-style-type: none;
  padding: 0;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item input[type="checkbox"] {
  margin-right: 10px;
}

.completed {
  text-decoration: line-through;
  color: #888;
}

.todo-item button {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.todo-stats {
  margin-top: 20px;
  text-align: center;
  color: #666;
  font-size: 14px;
}
\`\`\`

Kemudian impor di komponen Anda:

\`\`\`typescript
import React, { useState } from 'react';
import './Todo.css';
// Kode komponen lainnya
\`\`\`

## Menggunakan TailwindCSS (Alternatif)

Jika Anda menggunakan TailwindCSS, Anda dapat menata komponen Anda langsung dengan kelas utilitas:

\`\`\`tsx
<div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
  <h1 className="text-2xl font-bold mb-4">Daftar Tugas</h1>
  
  <div className="flex mb-4">
    <input
      type="text"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      className="flex-1 p-2 border border-gray-300 rounded-l"
      placeholder="Tambahkan tugas baru"
      onKeyPress={(e) => e.key === 'Enter' && addTodo()}
    />
    <button 
      onClick={addTodo}
      className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
    >
      Tambah
    </button>
  </div>
  
  <ul className="space-y-2">
    {todos.map(todo => (
      <li 
        key={todo.id} 
        className="flex items-center justify-between p-2 border border-gray-200 rounded"
      >
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="mr-2"
          />
          <span className={todo.completed ? 'line-through text-gray-500' : ''}>
            {todo.text}
          </span>
        </div>
        <button 
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:text-red-700"
        >
          Hapus
        </button>
      </li>
    ))}
  </ul>
  
  <div className="mt-4 text-sm text-gray-500">
    {todos.length === 0 ? (
      'Belum ada tugas. Tambahkan di atas!'
    ) : (
      \`\${todos.filter(t => t.completed).length} dari \${todos.length} tugas selesai\`
    )}
  </div>
</div>
\`\`\`

## Menambahkan Persistensi Local Storage

Untuk membuat aplikasi Todo kita lebih berguna, mari tambahkan local storage agar todo tetap ada di antara refresh halaman:

\`\`\`tsx
import React, { useState, useEffect } from 'react';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    // Memuat todo dari localStorage pada render awal
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState('');

  // Menyimpan todo ke localStorage setiap kali mereka berubah
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Kode komponen lainnya tetap sama
  // ...
};
\`\`\`

## Menambahkan Fungsi Penyaringan

Mari tingkatkan aplikasi Todo kita dengan kemampuan untuk menyaring todo berdasarkan status penyelesaiannya:

\`\`\`tsx
type FilterStatus = 'all' | 'active' | 'completed';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');

  // Menyaring todo berdasarkan filter yang dipilih
  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });

  // Menambahkan tombol filter ke UI
  return (
    <div className="todo-app">
      {/* Bagian komponen lainnya tetap sama */}
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          Semua
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          Aktif
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Selesai
        </button>
      </div>

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          {/* Item todo */}
        ))}
      </ul>
    </div>
  );
};
\`\`\`

## Kesimpulan

Selamat! Anda telah membangun aplikasi Daftar Tugas yang berfungsi penuh dengan React dan TypeScript. Proyek ini mendemonstrasikan beberapa konsep React yang penting:

1. **Manajemen State** dengan useState
2. **Efek Samping** dengan useEffect
3. **Integrasi TypeScript** untuk keamanan tipe
4. **Rendering Bersyarat** untuk elemen UI
5. **Penanganan Event** untuk interaksi pengguna
6. **Local Storage** untuk persistensi data

Anda dapat mengembangkan aplikasi ini lebih lanjut dengan:

- Menambahkan kategori atau tag untuk todo
- Mengimplementasikan pengurutan drag-and-drop
- Membuat tanggal jatuh tempo dan pengingat
- Menambahkan autentikasi pengguna untuk menyinkronkan todo di seluruh perangkat

Aplikasi Todo adalah proyek klasik yang membantu memperkuat pemahaman Anda tentang dasar-dasar React sambil membangun sesuatu yang praktis yang dapat Anda gunakan dalam kehidupan sehari-hari.
        `
        }
    },
    author: "Rusman",
    date: "2023-08-15",
    coverImage: "/images/blog/todo-app-react.svg",
    tags: ["React", "TypeScript", "Frontend", "Tutorial"],
    readTime: {
        en: "15 min read",
        id: "15 menit membaca"
    }
};

export default creatingTodoAppReactPost; 