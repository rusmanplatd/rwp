import type { I18nBlogPost } from '../types';

export const dockerComposeGuidePost: I18nBlogPost = {
  id: "docker-compose-guide",
  slug: "docker-compose-guide-multi-container-applications",
  translations: {
    en: {
      title: "Docker Compose Guide: Building Multi-Container Applications",
      excerpt: "Learn how to use Docker Compose to define, configure and run multi-container Docker applications with ease.",
      content: `
# Docker Compose Guide: Building Multi-Container Applications

In the world of containerization, running a single container is rarely enough for real-world applications. Most modern applications consist of multiple services working together. This is where Docker Compose comes in.

## What is Docker Compose?

Docker Compose is a tool for defining and running multi-container Docker applications. With Compose, you use a YAML file to configure your application's services, networks, and volumes. Then, with a single command, you create and start all the services from your configuration.

## Why Use Docker Compose?

- **Simplicity**: Define your entire application stack in a single file
- **Reproducibility**: Share your application setup with version control
- **Local Development**: Create isolated development environments
- **Testing**: Set up test environments that mirror production
- **Single Command Operations**: Start, stop, and rebuild services with one command
- **Environment Variables**: Easily manage configuration across environments

## Installing Docker Compose

Docker Compose is included with Docker Desktop for Windows and macOS. For Linux systems, you might need to install it separately:

\`\`\`bash
sudo apt update
sudo apt install docker-compose-plugin
\`\`\`

Verify the installation:

\`\`\`bash
docker compose version
\`\`\`

## Docker Compose File Structure

Docker Compose uses a YAML file (typically named \`docker-compose.yml\`) to define services, networks, and volumes:

\`\`\`yaml
version: '3'

services:
  # Your services go here
  
networks:
  # Your networks go here
  
volumes:
  # Your volumes go here
\`\`\`

## Creating Your First Docker Compose File

Let's create a simple web application with a web server and a database:

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./website:/usr/share/nginx/html
    depends_on:
      - db
    restart: always
    
  db:
    image: mysql:8.0
    volumes:
      - db_data:/var/lib/mysql
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: example
      MYSQL_DATABASE: webappdb
      MYSQL_USER: webuser
      MYSQL_PASSWORD: webpass
    
volumes:
  db_data:
\`\`\`

## Basic Docker Compose Commands

### Start Services

\`\`\`bash
docker compose up
\`\`\`

Run in detached mode (background):

\`\`\`bash
docker compose up -d
\`\`\`

### Stop Services

\`\`\`bash
docker compose down
\`\`\`

Remove volumes when stopping:

\`\`\`bash
docker compose down -v
\`\`\`

### View Logs

\`\`\`bash
docker compose logs
\`\`\`

Follow logs in real-time:

\`\`\`bash
docker compose logs -f
\`\`\`

### List Services

\`\`\`bash
docker compose ps
\`\`\`

### Execute Commands in Services

\`\`\`bash
docker compose exec web sh
docker compose exec db mysql -u root -p
\`\`\`

## Building Images with Docker Compose

You can build custom images directly with Docker Compose:

\`\`\`yaml
version: '3'

services:
  webapp:
    build: ./webapp
    ports:
      - "5000:5000"
\`\`\`

Where \`./webapp\` is a directory containing a Dockerfile.

To build and start:

\`\`\`bash
docker compose up --build
\`\`\`

## Advanced Docker Compose Features

### Environment Variables

Use environment variables in your Compose file:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    environment:
      - DEBUG=true
      - API_URL=http://api:8000
\`\`\`

Or use an environment file:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    env_file:
      - ./web.env
\`\`\`

### Networks

Create custom networks for your services:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    networks:
      - frontend
      
  api:
    image: api:latest
    networks:
      - frontend
      - backend
      
  db:
    image: postgres:13
    networks:
      - backend
      
networks:
  frontend:
  backend:
\`\`\`

### Depends On

Control the startup order of your services:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    depends_on:
      - api
      
  api:
    image: api:latest
    depends_on:
      - db
      
  db:
    image: postgres:13
\`\`\`

### Healthchecks

Ensure services are ready before depending services start:

\`\`\`yaml
services:
  db:
    image: postgres:13
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5
\`\`\`

## Real-World Example: MERN Stack Application

Here's a more complex example of a MERN (MongoDB, Express, React, Node.js) stack application:

\`\`\`yaml
version: '3'

services:
  frontend:
    build: ./client
    ports:
      - "3000:3000"
    depends_on:
      - backend
    environment:
      - REACT_APP_API_URL=http://localhost:5000/api
    volumes:
      - ./client:/app
      - /app/node_modules
      
  backend:
    build: ./server
    ports:
      - "5000:5000"
    depends_on:
      - mongo
    environment:
      - MONGO_URI=mongodb://mongo:27017/mernapp
      - NODE_ENV=development
      - PORT=5000
    volumes:
      - ./server:/app
      - /app/node_modules
      
  mongo:
    image: mongo:4.4
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    
volumes:
  mongo_data:
\`\`\`

## Docker Compose in Production

While Docker Compose is great for development, for production environments, consider:

1. **Docker Swarm**: Native Docker clustering with Compose file support
2. **Kubernetes**: More powerful orchestration with Kompose to convert Compose files
3. **Docker Compose in Production Mode**: Use production overrides

### Production Overrides Example

Base file (\`docker-compose.yml\`):

\`\`\`yaml
version: '3'

services:
  web:
    build: ./web
    ports:
      - "80:80"
\`\`\`

Production override (\`docker-compose.prod.yml\`):

\`\`\`yaml
version: '3'

services:
  web:
    restart: always
    environment:
      - NODE_ENV=production
    deploy:
      replicas: 3
\`\`\`

Run with:

\`\`\`bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
\`\`\`

## Best Practices for Docker Compose

1. **Version Control**: Keep your Compose files in version control
2. **Environment Variables**: Use .env files for environment-specific configuration
3. **Service Naming**: Use meaningful names for your services
4. **Volume Naming**: Name volumes explicitly for better management
5. **Network Segmentation**: Use multiple networks for better security
6. **Health Checks**: Implement health checks for critical services
7. **Logging**: Configure appropriate logging drivers
8. **Secrets Management**: Use Docker secrets for sensitive data

## Conclusion

Docker Compose is an essential tool for developers working with Docker. It simplifies the process of defining and running multi-container applications, making development, testing, and deployment more efficient and reproducible.

By mastering Docker Compose, you can streamline your development workflow and ensure consistency across different environments, from development to production.

## Further Resources

- [Official Docker Compose Documentation](https://docs.docker.com/compose/)
- [Docker Compose File Reference](https://docs.docker.com/compose/compose-file/)
- [Docker Compose CLI Reference](https://docs.docker.com/compose/reference/)
`,
    },
    id: {
      title: "Panduan Docker Compose: Membangun Aplikasi Multi-Container",
      excerpt: "Pelajari cara menggunakan Docker Compose untuk mendefinisikan, mengkonfigurasi, dan menjalankan aplikasi Docker multi-container dengan mudah.",
      content: `
# Panduan Docker Compose: Membangun Aplikasi Multi-Container

Dalam dunia kontainerisasi, menjalankan satu kontainer saja jarang cukup untuk aplikasi dunia nyata. Sebagian besar aplikasi modern terdiri dari beberapa layanan yang bekerja bersama. Di sinilah Docker Compose berperan.

## Apa itu Docker Compose?

Docker Compose adalah alat untuk mendefinisikan dan menjalankan aplikasi Docker multi-container. Dengan Compose, Anda menggunakan file YAML untuk mengkonfigurasi layanan, jaringan, dan volume aplikasi Anda. Kemudian, dengan satu perintah, Anda membuat dan memulai semua layanan dari konfigurasi Anda.

## Mengapa Menggunakan Docker Compose?

- **Kesederhanaan**: Definisikan seluruh stack aplikasi Anda dalam satu file
- **Reproduksibilitas**: Bagikan pengaturan aplikasi Anda dengan kontrol versi
- **Pengembangan Lokal**: Buat lingkungan pengembangan yang terisolasi
- **Pengujian**: Siapkan lingkungan pengujian yang mencerminkan produksi
- **Operasi Satu Perintah**: Mulai, hentikan, dan bangun kembali layanan dengan satu perintah
- **Variabel Lingkungan**: Kelola konfigurasi dengan mudah di berbagai lingkungan

## Menginstal Docker Compose

Docker Compose disertakan dengan Docker Desktop untuk Windows dan macOS. Untuk sistem Linux, Anda mungkin perlu menginstalnya secara terpisah:

\`\`\`bash
sudo apt update
sudo apt install docker-compose-plugin
\`\`\`

Verifikasi instalasi:

\`\`\`bash
docker compose version
\`\`\`

## Struktur File Docker Compose

Docker Compose menggunakan file YAML (biasanya bernama \`docker-compose.yml\`) untuk mendefinisikan layanan, jaringan, dan volume:

\`\`\`yaml
version: '3'

services:
  # Layanan Anda di sini
  
networks:
  # Jaringan Anda di sini
  
volumes:
  # Volume Anda di sini
\`\`\`

## Membuat File Docker Compose Pertama Anda

Mari buat aplikasi web sederhana dengan server web dan database:

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./website:/usr/share/nginx/html
    depends_on:
      - db
    restart: always
    
  db:
    image: mysql:8.0
    volumes:
      - db_data:/var/lib/mysql
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: example
      MYSQL_DATABASE: webappdb
      MYSQL_USER: webuser
      MYSQL_PASSWORD: webpass
    
volumes:
  db_data:
\`\`\`

## Perintah Dasar Docker Compose

### Memulai Layanan

\`\`\`bash
docker compose up
\`\`\`

Jalankan dalam mode terpisah (background):

\`\`\`bash
docker compose up -d
\`\`\`

### Menghentikan Layanan

\`\`\`bash
docker compose down
\`\`\`

Hapus volume saat berhenti:

\`\`\`bash
docker compose down -v
\`\`\`

### Melihat Log

\`\`\`bash
docker compose logs
\`\`\`

Ikuti log secara real-time:

\`\`\`bash
docker compose logs -f
\`\`\`

### Daftar Layanan

\`\`\`bash
docker compose ps
\`\`\`

### Menjalankan Perintah dalam Layanan

\`\`\`bash
docker compose exec web sh
docker compose exec db mysql -u root -p
\`\`\`

## Membangun Image dengan Docker Compose

Anda dapat membangun image kustom langsung dengan Docker Compose:

\`\`\`yaml
version: '3'

services:
  webapp:
    build: ./webapp
    ports:
      - "5000:5000"
\`\`\`

Di mana \`./webapp\` adalah direktori yang berisi Dockerfile.

Untuk membangun dan memulai:

\`\`\`bash
docker compose up --build
\`\`\`

## Fitur Lanjutan Docker Compose

### Variabel Lingkungan

Gunakan variabel lingkungan dalam file Compose Anda:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    environment:
      - DEBUG=true
      - API_URL=http://api:8000
\`\`\`

Atau gunakan file lingkungan:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    env_file:
      - ./web.env
\`\`\`

### Jaringan

Buat jaringan kustom untuk layanan Anda:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    networks:
      - frontend
      
  api:
    image: api:latest
    networks:
      - frontend
      - backend
      
  db:
    image: postgres:13
    networks:
      - backend
      
networks:
  frontend:
  backend:
\`\`\`

### Depends On

Kontrol urutan startup layanan Anda:

\`\`\`yaml
services:
  web:
    image: nginx:alpine
    depends_on:
      - api
      
  api:
    image: api:latest
    depends_on:
      - db
      
  db:
    image: postgres:13
\`\`\`

### Healthchecks

Pastikan layanan siap sebelum layanan yang bergantung dimulai:

\`\`\`yaml
services:
  db:
    image: postgres:13
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5
\`\`\`

## Contoh Dunia Nyata: Aplikasi Stack MERN

Berikut contoh yang lebih kompleks dari aplikasi stack MERN (MongoDB, Express, React, Node.js):

\`\`\`yaml
version: '3'

services:
  frontend:
    build: ./client
    ports:
      - "3000:3000"
    depends_on:
      - backend
    environment:
      - REACT_APP_API_URL=http://localhost:5000/api
    volumes:
      - ./client:/app
      - /app/node_modules
      
  backend:
    build: ./server
    ports:
      - "5000:5000"
    depends_on:
      - mongo
    environment:
      - MONGO_URI=mongodb://mongo:27017/mernapp
      - NODE_ENV=development
      - PORT=5000
    volumes:
      - ./server:/app
      - /app/node_modules
      
  mongo:
    image: mongo:4.4
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    
volumes:
  mongo_data:
\`\`\`

## Docker Compose di Produksi

Meskipun Docker Compose bagus untuk pengembangan, untuk lingkungan produksi, pertimbangkan:

1. **Docker Swarm**: Clustering Docker native dengan dukungan file Compose
2. **Kubernetes**: Orkestrasi yang lebih kuat dengan Kompose untuk mengkonversi file Compose
3. **Docker Compose dalam Mode Produksi**: Gunakan override produksi

### Contoh Override Produksi

File dasar (\`docker-compose.yml\`):

\`\`\`yaml
version: '3'

services:
  web:
    build: ./web
    ports:
      - "80:80"
\`\`\`

Override produksi (\`docker-compose.prod.yml\`):

\`\`\`yaml
version: '3'

services:
  web:
    restart: always
    environment:
      - NODE_ENV=production
    deploy:
      replicas: 3
\`\`\`

Jalankan dengan:

\`\`\`bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
\`\`\`

## Praktik Terbaik untuk Docker Compose

1. **Kontrol Versi**: Simpan file Compose Anda dalam kontrol versi
2. **Variabel Lingkungan**: Gunakan file .env untuk konfigurasi khusus lingkungan
3. **Penamaan Layanan**: Gunakan nama yang bermakna untuk layanan Anda
4. **Penamaan Volume**: Beri nama volume secara eksplisit untuk manajemen yang lebih baik
5. **Segmentasi Jaringan**: Gunakan beberapa jaringan untuk keamanan yang lebih baik
6. **Pemeriksaan Kesehatan**: Terapkan pemeriksaan kesehatan untuk layanan kritis
7. **Logging**: Konfigurasikan driver logging yang sesuai
8. **Manajemen Rahasia**: Gunakan Docker secrets untuk data sensitif

## Kesimpulan

Docker Compose adalah alat penting bagi pengembang yang bekerja dengan Docker. Ini menyederhanakan proses mendefinisikan dan menjalankan aplikasi multi-container, membuat pengembangan, pengujian, dan penerapan lebih efisien dan dapat direproduksi.

Dengan menguasai Docker Compose, Anda dapat merampingkan alur kerja pengembangan Anda dan memastikan konsistensi di berbagai lingkungan, dari pengembangan hingga produksi.

## Sumber Daya Lebih Lanjut

- [Dokumentasi Resmi Docker Compose](https://docs.docker.com/compose/)
- [Referensi File Docker Compose](https://docs.docker.com/compose/compose-file/)
- [Referensi CLI Docker Compose](https://docs.docker.com/compose/reference/)
`,
    },
  },
  author: "Rusman Pranoto",
  date: "2023-12-15",
  coverImage: "/images/blog/docker-compose.svg",
  tags: ["docker", "docker-compose", "devops", "containerization"],
  readTime: {
    en: "18 min read",
    id: "18 menit membaca"
  }
};
