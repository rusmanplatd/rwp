import type { BlogPost } from './posts';

export interface I18nBlogPost {
  id: string;
  slug: string;
  translations: {
    en: {
      title: string;
      excerpt: string;
      content: string;
    },
    id: {
      title: string;
      excerpt: string;
      content: string;
    }
  };
  author: string;
  date: string;
  coverImage: string;
  tags: string[];
  readTime: {
    en: string;
    id: string;
  };
}

export const i18nBlogPosts: I18nBlogPost[] = [
  {
    id: "0",
    slug: "setting-up-laravel-development-environment-ubuntu",
    translations: {
      en: {
        title: "Setting Up a Complete Laravel Development Environment on Ubuntu",
        excerpt: "A comprehensive guide to setting up multiple PHP versions, Composer, NVM, Git, Nginx, and SSL for Laravel development on Ubuntu servers.",
        content: `
# Setting Up a Complete Laravel Development Environment on Ubuntu

This guide will walk you through setting up a complete development environment for Laravel projects on an Ubuntu server. We'll cover installing multiple PHP versions, Composer, Node.js via NVM, Git, and Nginx.

## Installing Multiple PHP Versions

Ubuntu's default repositories typically include only one PHP version. To install multiple versions, we'll use a PPA (Personal Package Archive).

### Step 1: Add the PHP Repository

\`\`\`bash
sudo apt update
sudo apt install software-properties-common
sudo add-apt-repository ppa:ondrej/php
sudo apt update
\`\`\`

### Step 2: Install Different PHP Versions

Let's install PHP 7.4, 8.0, and 8.1:

\`\`\`bash
# Install PHP 7.4
sudo apt install php7.4 php7.4-cli php7.4-fpm php7.4-common php7.4-mysql php7.4-zip php7.4-gd php7.4-mbstring php7.4-curl php7.4-xml php7.4-bcmath php7.4-json

# Install PHP 8.0
sudo apt install php8.0 php8.0-cli php8.0-fpm php8.0-common php8.0-mysql php8.0-zip php8.0-gd php8.0-mbstring php8.0-curl php8.0-xml php8.0-bcmath

# Install PHP 8.1
sudo apt install php8.1 php8.1-cli php8.1-fpm php8.1-common php8.1-mysql php8.1-zip php8.1-gd php8.1-mbstring php8.1-curl php8.1-xml php8.1-bcmath
\`\`\`

### Step 3: Switch Between PHP Versions

Use the \`update-alternatives\` command to switch between PHP versions:

\`\`\`bash
# Configure PHP alternatives
sudo update-alternatives --set php /usr/bin/php8.1
\`\`\`

To switch to a different version:

\`\`\`bash
sudo update-alternatives --config php
\`\`\`

This will show a menu where you can select the PHP version you want to use.

## Installing Composer

Composer is a dependency manager for PHP. Here's how to install it:

\`\`\`bash
# Download the installer
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"

# Verify the installer
php -r "if (hash_file('sha384', 'composer-setup.php') === '55ce33d7678c5a611085589f1f3ddf8b3c52d662cd01d4ba75c0ee0459970c2200a51f492d557530c71c15d8dba01eae') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"

# Install Composer globally
sudo php composer-setup.php --install-dir=/usr/local/bin --filename=composer

# Clean up
php -r "unlink('composer-setup.php');"
\`\`\`

Verify the installation:

\`\`\`bash
composer --version
\`\`\`

## Installing NVM and Node.js

NVM (Node Version Manager) allows you to install and manage multiple versions of Node.js.

### Step 1: Install NVM

\`\`\`bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
\`\`\`

Load NVM:

\`\`\`bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \\. "$NVM_DIR/bash_completion"
\`\`\`

### Step 2: Install Node.js

\`\`\`bash
# Install the latest LTS version
nvm install --lts

# Install a specific version
nvm install 16.14.0

# Switch between versions
nvm use 16.14.0
\`\`\`

## Installing Git

\`\`\`bash
sudo apt update
sudo apt install git

# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
\`\`\`

## Installing and Configuring Nginx

### Step 1: Install Nginx

\`\`\`bash
sudo apt update
sudo apt install nginx
\`\`\`

### Step 2: Configure Nginx for Laravel

Create a new server block configuration:

\`\`\`bash
sudo nano /etc/nginx/sites-available/laravel
\`\`\`

Add the following configuration:

\`\`\`nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/laravel/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \\.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\\.(?!well-known).* {
        deny all;
    }
}
\`\`\`

Enable the site:

\`\`\`bash
sudo ln -s /etc/nginx/sites-available/laravel /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

## Setting Up SSL with Certbot

Securing your Laravel application with HTTPS is essential for production environments. Let's set up SSL certificates using Certbot, which automates the process of obtaining and renewing certificates from Let's Encrypt.

### Step 1: Install Certbot

\`\`\`bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
\`\`\`

### Step 2: Obtain SSL Certificate

Run Certbot with the Nginx plugin to automatically obtain and configure SSL for your domain:

\`\`\`bash
sudo certbot --nginx -d your-domain.com
\`\`\`

Follow the interactive prompts:
- Enter your email address for renewal notifications
- Agree to the terms of service
- Choose whether to redirect HTTP traffic to HTTPS (recommended)

### Step 3: Verify Auto-Renewal

Certbot sets up a timer to automatically renew certificates before they expire. You can verify this with:

\`\`\`bash
sudo systemctl status certbot.timer
\`\`\`

To test the renewal process without actually renewing the certificate:

\`\`\`bash
sudo certbot renew --dry-run
\`\`\`

### Step 4: Verify SSL Configuration

After Certbot completes, it will modify your Nginx configuration to include SSL settings. The updated configuration should look similar to this:

\`\`\`nginx
server {
    server_name your-domain.com;
    root /var/www/laravel/public;
    
    # ... other Laravel configuration ...
    
    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    if ($host = your-domain.com) {
        return 301 https://$host$request_uri;
    } # managed by Certbot
    
    listen 80;
    server_name your-domain.com;
    return 404; # managed by Certbot
}
\`\`\`

## Setting Up a New Laravel Project

Now that we have all the necessary tools installed, let's create a new Laravel project:

\`\`\`bash
# Create a new Laravel project
composer create-project laravel/laravel example-app

# Navigate to the project directory
cd example-app

# Install npm dependencies
npm install

# Start the development server
php artisan serve
\`\`\`

## Switching PHP Versions for a Specific Project

If you need to use a specific PHP version for a project:

\`\`\`bash
# For CLI operations
sudo update-alternatives --set php /usr/bin/php7.4

# For Nginx (edit the server block)
sudo nano /etc/nginx/sites-available/laravel
# Change: fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
# To: fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;

sudo systemctl restart nginx
\`\`\`

## Conclusion

You now have a complete Laravel development environment set up on your Ubuntu server with multiple PHP versions, Composer, Node.js, Git, and Nginx with SSL encryption. This setup gives you the flexibility to work with different Laravel projects that might require different PHP versions while ensuring your applications are served securely.

Remember to keep your software updated regularly:

\`\`\`bash
sudo apt update
sudo apt upgrade
composer self-update
nvm install --lts
sudo certbot renew
\`\`\`

Happy coding with Laravel!
        `
      },
      id: {
        title: "Menyiapkan Lingkungan Pengembangan Laravel Lengkap di Ubuntu",
        excerpt: "Panduan komprehensif untuk menyiapkan beberapa versi PHP, Composer, NVM, Git, Nginx, dan SSL untuk pengembangan Laravel di server Ubuntu.",
        content: `
# Menyiapkan Lingkungan Pengembangan Laravel Lengkap di Ubuntu

Panduan ini akan membantu Anda menyiapkan lingkungan pengembangan lengkap untuk proyek Laravel di server Ubuntu. Kita akan membahas instalasi beberapa versi PHP, Composer, Node.js melalui NVM, Git, dan Nginx.

## Menginstal Beberapa Versi PHP

Repositori default Ubuntu biasanya hanya menyertakan satu versi PHP. Untuk menginstal beberapa versi, kita akan menggunakan PPA (Personal Package Archive).

### Langkah 1: Tambahkan Repositori PHP

\`\`\`bash
sudo apt update
sudo apt install software-properties-common
sudo add-apt-repository ppa:ondrej/php
sudo apt update
\`\`\`

### Langkah 2: Instal Versi PHP yang Berbeda

Mari instal PHP 7.4, 8.0, dan 8.1:

\`\`\`bash
# Instal PHP 7.4
sudo apt install php7.4 php7.4-cli php7.4-fpm php7.4-common php7.4-mysql php7.4-zip php7.4-gd php7.4-mbstring php7.4-curl php7.4-xml php7.4-bcmath php7.4-json

# Instal PHP 8.0
sudo apt install php8.0 php8.0-cli php8.0-fpm php8.0-common php8.0-mysql php8.0-zip php8.0-gd php8.0-mbstring php8.0-curl php8.0-xml php8.0-bcmath

# Instal PHP 8.1
sudo apt install php8.1 php8.1-cli php8.1-fpm php8.1-common php8.1-mysql php8.1-zip php8.1-gd php8.1-mbstring php8.1-curl php8.1-xml php8.1-bcmath
\`\`\`

### Langkah 3: Beralih Antara Versi PHP

Gunakan perintah \`update-alternatives\` untuk beralih antara versi PHP:

\`\`\`bash
# Konfigurasi alternatif PHP
sudo update-alternatives --set php /usr/bin/php8.1
\`\`\`

Untuk beralih ke versi yang berbeda:

\`\`\`bash
sudo update-alternatives --config php
\`\`\`

Ini akan menampilkan menu di mana Anda dapat memilih versi PHP yang ingin Anda gunakan.

## Menginstal Composer

Composer adalah manajer dependensi untuk PHP. Berikut cara menginstalnya:

\`\`\`bash
# Unduh installer
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"

# Verifikasi installer
php -r "if (hash_file('sha384', 'composer-setup.php') === '55ce33d7678c5a611085589f1f3ddf8b3c52d662cd01d4ba75c0ee0459970c2200a51f492d557530c71c15d8dba01eae') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"

# Instal Composer secara global
sudo php composer-setup.php --install-dir=/usr/local/bin --filename=composer

# Bersihkan
php -r "unlink('composer-setup.php');"
\`\`\`

Verifikasi instalasi:

\`\`\`bash
composer --version
\`\`\`

## Menginstal NVM dan Node.js

NVM (Node Version Manager) memungkinkan Anda menginstal dan mengelola beberapa versi Node.js.

### Langkah 1: Instal NVM

\`\`\`bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
\`\`\`

Muat NVM:

\`\`\`bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \\. "$NVM_DIR/bash_completion"
\`\`\`

### Langkah 2: Instal Node.js

\`\`\`bash
# Instal versi LTS terbaru
nvm install --lts

# Instal versi tertentu
nvm install 16.14.0

# Beralih antara versi
nvm use 16.14.0
\`\`\`

## Menginstal Git

\`\`\`bash
sudo apt update
sudo apt install git

# Konfigurasi Git
git config --global user.name "Nama Anda"
git config --global user.email "email.anda@example.com"
\`\`\`

## Menginstal dan Mengkonfigurasi Nginx

### Langkah 1: Instal Nginx

\`\`\`bash
sudo apt update
sudo apt install nginx
\`\`\`

### Langkah 2: Konfigurasi Nginx untuk Laravel

Buat konfigurasi server block baru:

\`\`\`bash
sudo nano /etc/nginx/sites-available/laravel
\`\`\`

Tambahkan konfigurasi berikut:

\`\`\`nginx
server {
    listen 80;
    server_name domain-anda.com;
    root /var/www/laravel/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \\.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\\.(?!well-known).* {
        deny all;
    }
}
\`\`\`

Aktifkan situs:

\`\`\`bash
sudo ln -s /etc/nginx/sites-available/laravel /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

## Menyiapkan SSL dengan Certbot

Mengamankan aplikasi Laravel Anda dengan HTTPS sangat penting untuk lingkungan produksi. Mari siapkan sertifikat SSL menggunakan Certbot, yang mengotomatisasi proses mendapatkan dan memperbarui sertifikat dari Let's Encrypt.

### Langkah 1: Instal Certbot

\`\`\`bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
\`\`\`

### Langkah 2: Dapatkan Sertifikat SSL

Jalankan Certbot dengan plugin Nginx untuk secara otomatis mendapatkan dan mengkonfigurasi SSL untuk domain Anda:

\`\`\`bash
sudo certbot --nginx -d domain-anda.com
\`\`\`

Ikuti petunjuk interaktif:
- Masukkan alamat email Anda untuk notifikasi pembaruan
- Setujui persyaratan layanan
- Pilih apakah akan mengalihkan lalu lintas HTTP ke HTTPS (direkomendasikan)

### Langkah 3: Verifikasi Pembaruan Otomatis

Certbot menyiapkan timer untuk secara otomatis memperbarui sertifikat sebelum kedaluwarsa. Anda dapat memverifikasi ini dengan:

\`\`\`bash
sudo systemctl status certbot.timer
\`\`\`

Untuk menguji proses pembaruan tanpa benar-benar memperbarui sertifikat:

\`\`\`bash
sudo certbot renew --dry-run
\`\`\`

### Langkah 4: Verifikasi Konfigurasi SSL

Setelah Certbot selesai, ia akan memodifikasi konfigurasi Nginx Anda untuk menyertakan pengaturan SSL. Konfigurasi yang diperbarui akan terlihat seperti ini:

\`\`\`nginx
server {
    server_name domain-anda.com;
    root /var/www/laravel/public;
    
    # ... konfigurasi Laravel lainnya ...
    
    listen 443 ssl; # dikelola oleh Certbot
    ssl_certificate /etc/letsencrypt/live/domain-anda.com/fullchain.pem; # dikelola oleh Certbot
    ssl_certificate_key /etc/letsencrypt/live/domain-anda.com/privkey.pem; # dikelola oleh Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # dikelola oleh Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # dikelola oleh Certbot
}

server {
    if ($host = domain-anda.com) {
        return 301 https://$host$request_uri;
    } # dikelola oleh Certbot
    
    listen 80;
    server_name domain-anda.com;
    return 404; # dikelola oleh Certbot
}
\`\`\`

## Menyiapkan Proyek Laravel Baru

Sekarang setelah kita memiliki semua alat yang diperlukan terinstal, mari buat proyek Laravel baru:

\`\`\`bash
# Buat proyek Laravel baru
composer create-project laravel/laravel contoh-aplikasi

# Navigasi ke direktori proyek
cd contoh-aplikasi

# Instal dependensi npm
npm install

# Mulai server pengembangan
php artisan serve
\`\`\`

## Beralih Versi PHP untuk Proyek Tertentu

Jika Anda perlu menggunakan versi PHP tertentu untuk suatu proyek:

\`\`\`bash
# Untuk operasi CLI
sudo update-alternatives --set php /usr/bin/php7.4

# Untuk Nginx (edit server block)
sudo nano /etc/nginx/sites-available/laravel
# Ubah: fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
# Menjadi: fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;

sudo systemctl restart nginx
\`\`\`

## Kesimpulan

Sekarang Anda memiliki lingkungan pengembangan Laravel lengkap yang disiapkan di server Ubuntu Anda dengan beberapa versi PHP, Composer, Node.js, Git, dan Nginx dengan enkripsi SSL. Pengaturan ini memberi Anda fleksibilitas untuk bekerja dengan proyek Laravel yang berbeda yang mungkin memerlukan versi PHP yang berbeda sambil memastikan aplikasi Anda disajikan dengan aman.

Ingatlah untuk memperbarui perangkat lunak Anda secara teratur:

\`\`\`bash
sudo apt update
sudo apt upgrade
composer self-update
nvm install --lts
sudo certbot renew
\`\`\`

Selamat coding dengan Laravel!
        `
      }
    },
    author: "Developer Team",
    date: "2023-11-10",
    coverImage: "https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=1000&auto=format&fit=crop",
    tags: ["PHP", "Laravel", "Ubuntu", "DevOps", "Nginx", "Development Environment"],
    readTime: {
      en: "10 min",
      id: "10 menit"
    }
  },
  {
    id: "1",
    slug: "getting-started-with-react-hooks",
    translations: {
      en: {
        title: "Getting Started with React Hooks",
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
        `
      },
      id: {
        title: "Memulai dengan React Hooks",
        excerpt: "Pelajari cara menggunakan React Hooks untuk menyederhanakan komponen fungsional dan mengelola state secara efektif.",
        content: `
# Memulai dengan React Hooks

React Hooks diperkenalkan di React 16.8 sebagai cara untuk menggunakan state dan fitur React lainnya tanpa menulis class. Hooks memungkinkan Anda "mengaitkan" fitur state dan lifecycle React dari komponen fungsi.

## Mengapa Hooks?

Sebelum Hooks, jika Anda membutuhkan state dalam komponen, Anda harus menggunakan komponen class. Ini menyebabkan hierarki komponen yang kompleks dan menyulitkan penggunaan kembali logika stateful antar komponen.

Hooks menyelesaikan masalah ini dengan:

- Memungkinkan Anda menggunakan kembali logika stateful tanpa mengubah hierarki komponen
- Mengorganisir kode terkait bersama dalam satu komponen
- Menggunakan fungsi alih-alih class (yang bisa membingungkan dengan 'this')

## Hooks Dasar

### useState

Hook \`useState\` memungkinkan Anda menambahkan state ke komponen fungsional:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Anda mengklik {count} kali</p>
      <button onClick={() => setCount(count + 1)}>
        Klik saya
      </button>
    </div>
  );
}
\`\`\`

### useEffect

Hook \`useEffect\` memungkinkan Anda melakukan efek samping dalam komponen fungsi:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Anda mengklik \${count} kali\`;
  });

  return (
    <div>
      <p>Anda mengklik {count} kali</p>
      <button onClick={() => setCount(count + 1)}>
        Klik saya
      </button>
    </div>
  );
}
\`\`\`

### useContext

Hook \`useContext\` memungkinkan Anda berlangganan konteks React tanpa menambahkan nesting:

\`\`\`jsx
import React, { useContext } from 'react';
import { ThemeContext } from './theme-context';

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      Saya diatur oleh konteks tema!
    </button>
  );
}
\`\`\`

## Custom Hooks

Salah satu fitur terbaik dari Hooks adalah Anda dapat membuat Hooks sendiri untuk mengekstrak logika komponen menjadi fungsi yang dapat digunakan kembali.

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
      Tampilan {width > 768 ? 'Desktop' : 'Mobile'}
    </div>
  );
}
\`\`\`

## Aturan Hooks

Ada dua aturan penting yang harus diikuti saat menggunakan Hooks:

1. Hanya panggil Hooks di level teratas (tidak di dalam loop, kondisi, atau fungsi bersarang)
2. Hanya panggil Hooks dari komponen fungsi React atau custom Hooks

Mengikuti aturan ini memastikan bahwa Hooks berfungsi dengan benar dan mempertahankan state mereka antar render.

## Kesimpulan

React Hooks menyediakan API yang lebih langsung ke konsep React yang sudah Anda ketahui: props, state, context, refs, dan lifecycle. Mereka memudahkan penggunaan kembali logika stateful antar komponen dan membuat kode Anda lebih mudah dibaca dan dipelihara.

Mulailah dengan mengganti komponen class dengan komponen fungsi menggunakan Hooks, dan Anda akan segera melihat manfaatnya dalam aplikasi React Anda.
        `
      }
    },
    author: "John Doe",
    date: "2023-06-15",
    coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "JavaScript", "Web Development", "Frontend"],
    readTime: {
      en: "5 min",
      id: "5 menit"
    }
  }
];

// Function to get a blog post by slug with language support
export function getI18nPostBySlug(slug: string, language: string = 'en'): BlogPost | undefined {
  const post = i18nBlogPosts.find(post => post.slug === slug);
  
  if (!post) return undefined;
  
  // Convert I18nBlogPost to BlogPost with the requested language
  return {
    id: post.id,
    slug: post.slug,
    title: post.translations[language as keyof typeof post.translations]?.title || post.translations.en.title,
    excerpt: post.translations[language as keyof typeof post.translations]?.excerpt || post.translations.en.excerpt,
    content: post.translations[language as keyof typeof post.translations]?.content || post.translations.en.content,
    author: post.author,
    date: post.date,
    coverImage: post.coverImage,
    tags: post.tags,
    readTime: post.readTime[language as keyof typeof post.readTime] || post.readTime.en
  };
}

// Function to get all blog posts with language support
export function getAllI18nPosts(language: string = 'en'): BlogPost[] {
  return i18nBlogPosts.map(post => ({
    id: post.id,
    slug: post.slug,
    title: post.translations[language as keyof typeof post.translations]?.title || post.translations.en.title,
    excerpt: post.translations[language as keyof typeof post.translations]?.excerpt || post.translations.en.excerpt,
    content: post.translations[language as keyof typeof post.translations]?.content || post.translations.en.content,
    author: post.author,
    date: post.date,
    coverImage: post.coverImage,
    tags: post.tags,
    readTime: post.readTime[language as keyof typeof post.readTime] || post.readTime.en
  }));
}

// Function to get recent posts with language support
export function getRecentI18nPosts(count: number = 3, language: string = 'en'): BlogPost[] {
  return getAllI18nPosts(language)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

// Function to get posts by tag with language support
export function getI18nPostsByTag(tag: string, language: string = 'en'): BlogPost[] {
  return getAllI18nPosts(language).filter(post => post.tags.includes(tag));
} 