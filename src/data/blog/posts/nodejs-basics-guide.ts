import type { I18nBlogPost } from '../types';

export const nodejsBasicsGuidePost: I18nBlogPost = {
    id: "nodejs-basics-guide",
    slug: "nodejs-basics-guide",
    author: "Rusman Pranata",
    date: "2023-11-15",
    coverImage: "/images/blog/nodejs-basics.svg",
    tags: ["nodejs", "javascript", "backend", "web-development"],
    readTime: {
        en: "15 min read",
        id: "15 menit membaca"
    },
    translations: {
        en: {
            title: "Node.js Basics: Getting Started with Server-Side JavaScript",
            excerpt: "Learn the fundamentals of Node.js, how to set up your environment, create a basic server, and understand core concepts like modules and npm.",
            content: `
# Node.js Basics: Getting Started with Server-Side JavaScript

Node.js is a powerful JavaScript runtime built on Chrome's V8 JavaScript engine that allows developers to run JavaScript on the server-side. This guide will help you understand the basics of Node.js and get started with building server-side applications.

## What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser. It uses an event-driven, non-blocking I/O model that makes it lightweight and efficient, perfect for data-intensive real-time applications.

Key features of Node.js include:

- **JavaScript Everywhere**: Use the same language for both client and server-side code
- **Non-blocking I/O**: Asynchronous operations allow handling multiple requests simultaneously
- **Large Ecosystem**: Access to npm (Node Package Manager), the world's largest software registry
- **Scalability**: Well-suited for microservices architecture and scalable applications

## Installing Node.js

Before you start developing with Node.js, you need to install it on your system:

### For Ubuntu/Debian:

\`\`\`bash
# Using apt
sudo apt update
sudo apt install nodejs npm

# Using NVM (Node Version Manager) - recommended
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
source ~/.bashrc
nvm install --lts
\`\`\`

### For macOS:

\`\`\`bash
# Using Homebrew
brew install node

# Using NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
source ~/.zshrc  # or ~/.bash_profile
nvm install --lts
\`\`\`

### For Windows:

Download and install from the [official Node.js website](https://nodejs.org/)

Verify your installation:

\`\`\`bash
node -v
npm -v
\`\`\`

## Your First Node.js Application

Let's create a simple "Hello World" application:

1. Create a new file named \`app.js\`:

\`\`\`javascript
console.log("Hello, Node.js!");
\`\`\`

2. Run the application:

\`\`\`bash
node app.js
\`\`\`

You should see "Hello, Node.js!" printed in your terminal.

## Creating a Basic Web Server

One of Node.js's most common uses is creating web servers. Here's a simple example using the built-in \`http\` module:

\`\`\`javascript
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World from Node.js server!');
});

server.listen(port, hostname, () => {
  console.log(\`Server running at http://\${hostname}:\${port}/\`);
});
\`\`\`

Save this as \`server.js\` and run it with \`node server.js\`. Open your browser and navigate to \`http://localhost:3000\` to see your server in action.

## Understanding Node.js Modules

Modules are a core concept in Node.js. They allow you to organize your code into reusable components:

### Core Modules

Node.js comes with several built-in modules:

- \`http\`: For creating HTTP servers
- \`fs\`: For file system operations
- \`path\`: For handling file paths
- \`os\`: For operating system-related utilities
- \`events\`: For event handling

### Creating Your Own Modules

1. Create a module file (\`myModule.js\`):

\`\`\`javascript
// myModule.js
function greet(name) {
  return \`Hello, \${name}!\`;
}

module.exports = { greet };
\`\`\`

2. Use the module in another file:

\`\`\`javascript
// app.js
const myModule = require('./myModule');
console.log(myModule.greet('Node.js Developer'));
\`\`\`

## NPM: Node Package Manager

NPM is the default package manager for Node.js. It allows you to install and manage third-party packages:

### Initializing a Project

\`\`\`bash
mkdir my-project
cd my-project
npm init -y  # Creates a package.json file with default values
\`\`\`

### Installing Packages

\`\`\`bash
# Install a package and save it as a dependency
npm install express

# Install a package as a development dependency
npm install --save-dev nodemon
\`\`\`

### Using Installed Packages

\`\`\`javascript
// app.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World with Express!');
});

app.listen(port, () => {
  console.log(\`Example app listening at http://localhost:\${port}\`);
});
\`\`\`

## Asynchronous Programming in Node.js

Node.js is built around asynchronous programming. There are several ways to handle asynchronous operations:

### Callbacks

\`\`\`javascript
const fs = require('fs');

fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log(data);
});
\`\`\`

### Promises

\`\`\`javascript
const fs = require('fs').promises;

fs.readFile('file.txt', 'utf8')
  .then(data => {
    console.log(data);
  })
  .catch(err => {
    console.error('Error reading file:', err);
  });
\`\`\`

### Async/Await

\`\`\`javascript
const fs = require('fs').promises;

async function readFile() {
  try {
    const data = await fs.readFile('file.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error('Error reading file:', err);
  }
}

readFile();
\`\`\`

## Building a Simple REST API

Let's create a simple REST API using Express:

\`\`\`javascript
const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Sample data
let users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' }
];

// Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Get a specific user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send('User not found');
  res.json(user);
});

// Create a new user
app.post('/api/users', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(user);
  res.status(201).json(user);
});

app.listen(port, () => {
  console.log(\`API server running at http://localhost:\${port}\`);
});
\`\`\`

## Conclusion

This guide covers the basics of Node.js, from installation to creating a simple REST API. Node.js offers a powerful platform for building server-side applications with JavaScript. As you continue your journey, explore more advanced topics like authentication, database integration, and deployment strategies.

Remember that Node.js's strength lies in its non-blocking I/O model and vast ecosystem of packages. Leverage these advantages to build efficient, scalable applications.
        `
        },
        id: {
            title: "Dasar-dasar Node.js: Memulai dengan JavaScript di Sisi Server",
            excerpt: "Pelajari dasar-dasar Node.js, cara menyiapkan lingkungan, membuat server dasar, dan memahami konsep inti seperti modul dan npm.",
            content: `
# Dasar-dasar Node.js: Memulai dengan JavaScript di Sisi Server

Node.js adalah runtime JavaScript yang kuat dibangun di atas mesin JavaScript V8 Chrome yang memungkinkan pengembang menjalankan JavaScript di sisi server. Panduan ini akan membantu Anda memahami dasar-dasar Node.js dan memulai membangun aplikasi sisi server.

## Apa itu Node.js?

Node.js adalah lingkungan runtime JavaScript open-source, lintas platform yang menjalankan kode JavaScript di luar browser web. Ini menggunakan model I/O non-blocking yang berbasis peristiwa yang membuatnya ringan dan efisien, sempurna untuk aplikasi real-time yang intensif data.

Fitur utama Node.js meliputi:

- **JavaScript di Mana-mana**: Gunakan bahasa yang sama untuk kode sisi klien dan server
- **I/O Non-blocking**: Operasi asinkron memungkinkan penanganan beberapa permintaan secara bersamaan
- **Ekosistem Besar**: Akses ke npm (Node Package Manager), registri perangkat lunak terbesar di dunia
- **Skalabilitas**: Cocok untuk arsitektur microservices dan aplikasi yang dapat diskalakan

## Menginstal Node.js

Sebelum Anda mulai mengembangkan dengan Node.js, Anda perlu menginstalnya di sistem Anda:

### Untuk Ubuntu/Debian:

\`\`\`bash
# Menggunakan apt
sudo apt update
sudo apt install nodejs npm

# Menggunakan NVM (Node Version Manager) - direkomendasikan
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
source ~/.bashrc
nvm install --lts
\`\`\`

### Untuk macOS:

\`\`\`bash
# Menggunakan Homebrew
brew install node

# Menggunakan NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
source ~/.zshrc  # atau ~/.bash_profile
nvm install --lts
\`\`\`

### Untuk Windows:

Unduh dan instal dari [situs web resmi Node.js](https://nodejs.org/)

Verifikasi instalasi Anda:

\`\`\`bash
node -v
npm -v
\`\`\`

## Aplikasi Node.js Pertama Anda

Mari buat aplikasi "Hello World" sederhana:

1. Buat file baru bernama \`app.js\`:

\`\`\`javascript
console.log("Hello, Node.js!");
\`\`\`

2. Jalankan aplikasi:

\`\`\`bash
node app.js
\`\`\`

Anda akan melihat "Hello, Node.js!" tercetak di terminal Anda.

## Membuat Server Web Dasar

Salah satu penggunaan paling umum Node.js adalah membuat server web. Berikut contoh sederhana menggunakan modul \`http\` bawaan:

\`\`\`javascript
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World dari server Node.js!');
});

server.listen(port, hostname, () => {
  console.log(\`Server berjalan di http://\${hostname}:\${port}/\`);
});
\`\`\`

Simpan ini sebagai \`server.js\` dan jalankan dengan \`node server.js\`. Buka browser Anda dan arahkan ke \`http://localhost:3000\` untuk melihat server Anda beraksi.

## Memahami Modul Node.js

Modul adalah konsep inti di Node.js. Mereka memungkinkan Anda mengatur kode Anda menjadi komponen yang dapat digunakan kembali:

### Modul Inti

Node.js hadir dengan beberapa modul bawaan:

- \`http\`: Untuk membuat server HTTP
- \`fs\`: Untuk operasi sistem file
- \`path\`: Untuk menangani jalur file
- \`os\`: Untuk utilitas terkait sistem operasi
- \`events\`: Untuk penanganan peristiwa

### Membuat Modul Anda Sendiri

1. Buat file modul (\`myModule.js\`):

\`\`\`javascript
// myModule.js
function greet(name) {
  return \`Halo, \${name}!\`;
}

module.exports = { greet };
\`\`\`

2. Gunakan modul di file lain:

\`\`\`javascript
// app.js
const myModule = require('./myModule');
console.log(myModule.greet('Pengembang Node.js'));
\`\`\`

## NPM: Node Package Manager

NPM adalah pengelola paket default untuk Node.js. Ini memungkinkan Anda menginstal dan mengelola paket pihak ketiga:

### Menginisialisasi Proyek

\`\`\`bash
mkdir proyek-saya
cd proyek-saya
npm init -y  # Membuat file package.json dengan nilai default
\`\`\`

### Menginstal Paket

\`\`\`bash
# Instal paket dan simpan sebagai dependensi
npm install express

# Instal paket sebagai dependensi pengembangan
npm install --save-dev nodemon
\`\`\`

### Menggunakan Paket yang Diinstal

\`\`\`javascript
// app.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World dengan Express!');
});

app.listen(port, () => {
  console.log(\`Contoh aplikasi mendengarkan di http://localhost:\${port}\`);
});
\`\`\`

## Pemrograman Asinkron di Node.js

Node.js dibangun di sekitar pemrograman asinkron. Ada beberapa cara untuk menangani operasi asinkron:

### Callback

\`\`\`javascript
const fs = require('fs');

fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error membaca file:', err);
    return;
  }
  console.log(data);
});
\`\`\`

### Promise

\`\`\`javascript
const fs = require('fs').promises;

fs.readFile('file.txt', 'utf8')
  .then(data => {
    console.log(data);
  })
  .catch(err => {
    console.error('Error membaca file:', err);
  });
\`\`\`

### Async/Await

\`\`\`javascript
const fs = require('fs').promises;

async function readFile() {
  try {
    const data = await fs.readFile('file.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error('Error membaca file:', err);
  }
}

readFile();
\`\`\`

## Membangun API REST Sederhana

Mari buat API REST sederhana menggunakan Express:

\`\`\`javascript
const express = require('express');
const app = express();
const port = 3000;

// Middleware untuk mengurai permintaan JSON
app.use(express.json());

// Data sampel
let users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' }
];

// Dapatkan semua pengguna
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Dapatkan pengguna tertentu
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send('Pengguna tidak ditemukan');
  res.json(user);
});

// Buat pengguna baru
app.post('/api/users', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(user);
  res.status(201).json(user);
});

app.listen(port, () => {
  console.log(\`Server API berjalan di http://localhost:\${port}\`);
});
\`\`\`

## Kesimpulan

Panduan ini mencakup dasar-dasar Node.js, dari instalasi hingga membuat API REST sederhana. Node.js menawarkan platform yang kuat untuk membangun aplikasi sisi server dengan JavaScript. Saat Anda melanjutkan perjalanan, jelajahi topik yang lebih canggih seperti otentikasi, integrasi database, dan strategi deployment.

Ingat bahwa kekuatan Node.js terletak pada model I/O non-blocking dan ekosistem paket yang luas. Manfaatkan keunggulan ini untuk membangun aplikasi yang efisien dan dapat diskalakan.
        `
        }
    }
};