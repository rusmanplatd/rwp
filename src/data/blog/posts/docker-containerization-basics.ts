import type { I18nBlogPost } from '../types';

export const dockerContainerizationBasicsPost: I18nBlogPost = {
  id: "docker-containerization-basics",
  slug: "docker-containerization-basics-getting-started",
  translations: {
    en: {
      title: "Docker Containerization Basics: Getting Started",
      excerpt: "Learn the fundamentals of Docker containerization, understand key concepts, and discover how to build, run, and manage your own Docker containers.",
      content: `
# Docker Containerization Basics: Getting Started

Docker has revolutionized how developers build, ship, and run applications. This guide covers the fundamental concepts of Docker containerization and provides practical steps to get started with this powerful technology.

## What is Docker?

Docker is an open-source platform that automates the deployment of applications inside lightweight, portable containers. Containers package an application with all its dependencies, libraries, and configuration files, ensuring it runs consistently across different environments.

## Why Use Docker?

- **Consistency**: Eliminates "it works on my machine" problems
- **Isolation**: Runs applications in isolated environments
- **Efficiency**: Uses fewer resources than virtual machines
- **Portability**: Works the same across development, testing, and production
- **Scalability**: Makes scaling applications up or down easier
- **Version Control**: Enables versioning of application environments

## Key Docker Concepts

### Images

A Docker image is a read-only template containing instructions for creating a Docker container. Think of it as a snapshot of your application and its environment.

### Containers

Containers are runnable instances of Docker images. They are isolated from each other and the host system, but can communicate through defined channels.

### Dockerfile

A Dockerfile is a text document containing commands to build a Docker image. It specifies the base image, application code, dependencies, and runtime configurations.

### Docker Hub

Docker Hub is a cloud-based registry service for storing and sharing Docker images. It offers both public and private repositories.

## Installing Docker

Docker is available for Windows, macOS, and various Linux distributions. Visit the [official Docker website](https://www.docker.com/get-started) for installation instructions specific to your operating system.

## Your First Docker Commands

### Check Docker Version

\`\`\`bash
docker --version
\`\`\`

### Run Your First Container

\`\`\`bash
docker run hello-world
\`\`\`

This command downloads the hello-world image and runs it in a container. The container outputs a message and then exits.

### List Images

\`\`\`bash
docker images
\`\`\`

### List Containers

List running containers:

\`\`\`bash
docker ps
\`\`\`

List all containers (including stopped ones):

\`\`\`bash
docker ps -a
\`\`\`

## Creating Your First Dockerfile

Let's create a simple Dockerfile for a Node.js application:

1. Create a new directory for your project:

\`\`\`bash
mkdir docker-node-app
cd docker-node-app
\`\`\`

2. Create a simple Node.js application:

\`\`\`bash
# Create package.json
echo '{
  "name": "docker-node-app",
  "version": "1.0.0",
  "main": "app.js",
  "scripts": {
    "start": "node app.js"
  }
}' > package.json

# Create app.js
echo 'const http = require("http");
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello from Docker!\\n");
});

const port = 3000;
server.listen(port, () => {
  console.log(\`Server running at http://localhost:\${port}/\`);
});' > app.js
\`\`\`

3. Create a Dockerfile:

\`\`\`bash
echo 'FROM node:14-alpine
WORKDIR /app
COPY package.json .
COPY app.js .
EXPOSE 3000
CMD ["node", "app.js"]' > Dockerfile
\`\`\`

4. Build the Docker image:

\`\`\`bash
docker build -t my-node-app .
\`\`\`

5. Run the container:

\`\`\`bash
docker run -p 3000:3000 my-node-app
\`\`\`

6. Visit http://localhost:3000 in your browser to see your application running.

## Working with Docker Images

### Pull an Image from Docker Hub

\`\`\`bash
docker pull nginx:latest
\`\`\`

### Build an Image from a Dockerfile

\`\`\`bash
docker build -t my-image:1.0 .
\`\`\`

### List Images

\`\`\`bash
docker images
\`\`\`

### Remove an Image

\`\`\`bash
docker rmi my-image:1.0
\`\`\`

## Managing Containers

### Run a Container

\`\`\`bash
docker run --name my-container -d -p 8080:80 nginx
\`\`\`

This command:
- Creates a container named "my-container"
- Runs it in detached mode (-d)
- Maps port 80 in the container to port 8080 on the host
- Uses the nginx image

### Stop a Container

\`\`\`bash
docker stop my-container
\`\`\`

### Start a Container

\`\`\`bash
docker start my-container
\`\`\`

### Remove a Container

\`\`\`bash
docker rm my-container
\`\`\`

### View Container Logs

\`\`\`bash
docker logs my-container
\`\`\`

### Execute Commands in a Running Container

\`\`\`bash
docker exec -it my-container bash
\`\`\`

## Docker Compose

Docker Compose is a tool for defining and running multi-container Docker applications.

### Create a docker-compose.yml File

\`\`\`yaml
version: '3'
services:
  web:
    image: nginx:latest
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html
  
  db:
    image: postgres:13
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
      POSTGRES_DB: mydb
    volumes:
      - postgres-data:/var/lib/postgresql/data

volumes:
  postgres-data:
\`\`\`

### Start Services

\`\`\`bash
docker compose up -d
\`\`\`

### Stop Services

\`\`\`bash
docker compose down
\`\`\`

## Best Practices

1. **Use Official Images**: Start with official images from Docker Hub when possible.

2. **Keep Images Small**: Use Alpine-based images and multi-stage builds to reduce image size.

3. **Don't Run as Root**: Create and use non-root users in your containers for security.

4. **Use .dockerignore**: Create a .dockerignore file to exclude unnecessary files from your build context.

5. **One Process per Container**: Design containers to run a single process or service.

6. **Use Environment Variables**: Parameterize your containers with environment variables.

7. **Label Your Images**: Add metadata to your images using labels.

8. **Use Volumes for Persistent Data**: Store persistent data in volumes, not in containers.

## Conclusion

Docker containerization provides a powerful way to package, distribute, and run applications. By understanding these basics, you're now ready to explore more advanced Docker features and integrate containers into your development workflow.

Remember that containerization is not just a technology but a mindset—think about your applications as composable, isolated services that can be developed, tested, and deployed independently.

## Further Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Docker Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
`,
    },
    id: {
      title: "Dasar-Dasar Kontainerisasi Docker: Memulai",
      excerpt: "Pelajari dasar-dasar kontainerisasi Docker, pahami konsep kunci, dan temukan cara membangun, menjalankan, dan mengelola container Docker Anda sendiri.",
      content: `
# Dasar-Dasar Kontainerisasi Docker: Memulai

Docker telah merevolusi cara pengembang membangun, mendistribusikan, dan menjalankan aplikasi. Panduan ini mencakup konsep dasar kontainerisasi Docker dan memberikan langkah-langkah praktis untuk memulai dengan teknologi yang powerful ini.

## Apa itu Docker?

Docker adalah platform open-source yang mengotomatisasi deployment aplikasi di dalam container yang ringan dan portable. Container mengemas aplikasi dengan semua dependensi, library, dan file konfigurasinya, memastikan aplikasi berjalan secara konsisten di berbagai lingkungan.

## Mengapa Menggunakan Docker?

- **Konsistensi**: Menghilangkan masalah "berjalan di mesin saya"
- **Isolasi**: Menjalankan aplikasi di lingkungan yang terisolasi
- **Efisiensi**: Menggunakan sumber daya lebih sedikit dibandingkan mesin virtual
- **Portabilitas**: Bekerja sama di lingkungan pengembangan, pengujian, dan produksi
- **Skalabilitas**: Memudahkan penskalaan aplikasi
- **Kontrol Versi**: Memungkinkan versioning lingkungan aplikasi

## Konsep Kunci Docker

### Images

Image Docker adalah template read-only yang berisi instruksi untuk membuat container Docker. Anggap ini sebagai snapshot dari aplikasi dan lingkungannya.

### Container

Container adalah instance yang dapat dijalankan dari image Docker. Container terisolasi satu sama lain dan dari sistem host, tetapi dapat berkomunikasi melalui saluran yang ditentukan.

### Dockerfile

Dockerfile adalah dokumen teks yang berisi perintah untuk membangun image Docker. Ini menentukan image dasar, kode aplikasi, dependensi, dan konfigurasi runtime.

### Docker Hub

Docker Hub adalah layanan registry berbasis cloud untuk menyimpan dan berbagi image Docker. Ini menawarkan repositori publik dan pribadi.

## Menginstal Docker

Docker tersedia untuk Windows, macOS, dan berbagai distribusi Linux. Kunjungi [situs web resmi Docker](https://www.docker.com/get-started) untuk instruksi instalasi khusus untuk sistem operasi Anda.

## Perintah Docker Pertama Anda

### Memeriksa Versi Docker

\`\`\`bash
docker --version
\`\`\`

### Menjalankan Container Pertama Anda

\`\`\`bash
docker run hello-world
\`\`\`

Perintah ini mengunduh image hello-world dan menjalankannya dalam container. Container menampilkan pesan dan kemudian keluar.

### Daftar Images

\`\`\`bash
docker images
\`\`\`

### Daftar Container

Daftar container yang sedang berjalan:

\`\`\`bash
docker ps
\`\`\`

Daftar semua container (termasuk yang sudah berhenti):

\`\`\`bash
docker ps -a
\`\`\`

## Membuat Dockerfile Pertama Anda

Mari buat Dockerfile sederhana untuk aplikasi Node.js:

1. Buat direktori baru untuk proyek Anda:

\`\`\`bash
mkdir docker-node-app
cd docker-node-app
\`\`\`

2. Buat aplikasi Node.js sederhana:

\`\`\`bash
# Buat package.json
echo '{
  "name": "docker-node-app",
  "version": "1.0.0",
  "main": "app.js",
  "scripts": {
    "start": "node app.js"
  }
}' > package.json

# Buat app.js
echo 'const http = require("http");
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello from Docker!\\n");
});

const port = 3000;
server.listen(port, () => {
  console.log(\`Server running at http://localhost:\${port}/\`);
});' > app.js
\`\`\`

3. Buat Dockerfile:

\`\`\`bash
echo 'FROM node:14-alpine
WORKDIR /app
COPY package.json .
COPY app.js .
EXPOSE 3000
CMD ["node", "app.js"]' > Dockerfile
\`\`\`

4. Build image Docker:

\`\`\`bash
docker build -t my-node-app .
\`\`\`

5. Jalankan container:

\`\`\`bash
docker run -p 3000:3000 my-node-app
\`\`\`

6. Kunjungi http://localhost:3000 di browser Anda untuk melihat aplikasi Anda berjalan.

## Bekerja dengan Image Docker

### Mengunduh Image dari Docker Hub

\`\`\`bash
docker pull nginx:latest
\`\`\`

### Membangun Image dari Dockerfile

\`\`\`bash
docker build -t my-image:1.0 .
\`\`\`

### Daftar Image

\`\`\`bash
docker images
\`\`\`

### Menghapus Image

\`\`\`bash
docker rmi my-image:1.0
\`\`\`

## Mengelola Container

### Menjalankan Container

\`\`\`bash
docker run --name my-container -d -p 8080:80 nginx
\`\`\`

Perintah ini:
- Membuat container bernama "my-container"
- Menjalankannya dalam mode detached (-d)
- Memetakan port 80 di container ke port 8080 di host
- Menggunakan image nginx

### Menghentikan Container

\`\`\`bash
docker stop my-container
\`\`\`

### Memulai Container

\`\`\`bash
docker start my-container
\`\`\`

### Menghapus Container

\`\`\`bash
docker rm my-container
\`\`\`

### Melihat Log Container

\`\`\`bash
docker logs my-container
\`\`\`

### Menjalankan Perintah di Container yang Berjalan

\`\`\`bash
docker exec -it my-container bash
\`\`\`

## Docker Compose

Docker Compose adalah alat untuk mendefinisikan dan menjalankan aplikasi Docker multi-container.

### Membuat File docker-compose.yml

\`\`\`yaml
version: '3'
services:
  web:
    image: nginx:latest
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html
  
  db:
    image: postgres:13
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
      POSTGRES_DB: mydb
    volumes:
      - postgres-data:/var/lib/postgresql/data

volumes:
  postgres-data:
\`\`\`

### Memulai Layanan

\`\`\`bash
docker compose up -d
\`\`\`

### Menghentikan Layanan

\`\`\`bash
docker compose down
\`\`\`

## Praktik Terbaik

1. **Gunakan Image Resmi**: Mulailah dengan image resmi dari Docker Hub jika memungkinkan.

2. **Jaga Image Tetap Kecil**: Gunakan image berbasis Alpine dan build multi-stage untuk mengurangi ukuran image.

3. **Jangan Jalankan sebagai Root**: Buat dan gunakan pengguna non-root di container Anda untuk keamanan.

4. **Gunakan .dockerignore**: Buat file .dockerignore untuk mengecualikan file yang tidak perlu dari konteks build Anda.

5. **Satu Proses per Container**: Desain container untuk menjalankan satu proses atau layanan.

6. **Gunakan Variabel Lingkungan**: Parameterisasi container Anda dengan variabel lingkungan.

7. **Beri Label pada Image Anda**: Tambahkan metadata ke image Anda menggunakan label.

8. **Gunakan Volume untuk Data Persisten**: Simpan data persisten di volume, bukan di container.

## Kesimpulan

Kontainerisasi Docker menyediakan cara yang powerful untuk mengemas, mendistribusikan, dan menjalankan aplikasi. Dengan memahami dasar-dasar ini, Anda sekarang siap untuk mengeksplorasi fitur Docker yang lebih canggih dan mengintegrasikan container ke dalam alur kerja pengembangan Anda.

Ingat bahwa kontainerisasi bukan hanya teknologi tetapi juga pola pikir—pikirkan aplikasi Anda sebagai layanan yang dapat disusun, terisolasi yang dapat dikembangkan, diuji, dan di-deploy secara independen.

## Sumber Daya Lebih Lanjut

- [Dokumentasi Docker](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)
- [Dokumentasi Docker Compose](https://docs.docker.com/compose/)
- [Praktik Terbaik Docker](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
`,
    },
  },
  author: "Rusman Pranoto",
  date: "2023-11-25",
  coverImage: "/images/blog/docker-containerization.svg",
  tags: ["docker", "containerization", "devops", "development"],
  readTime: {
    en: "15 min read",
    id: "15 menit membaca"
  }
};