import type { I18nBlogPost } from '../types';

export const dockerUbuntuServerPost: I18nBlogPost = {
  id: "docker-ubuntu-server",
  slug: "installing-setting-up-docker-ubuntu-server",
  translations: {
    en: {
      title: "Installing and Setting Up Docker on Ubuntu Server",
      excerpt: "A comprehensive guide to installing Docker on Ubuntu Server, configuring it properly, and running your first containers with best practices for security and performance.",
      content: `
# Installing and Setting Up Docker on Ubuntu Server

Docker has become an essential tool for developers and system administrators, allowing applications to be packaged and run in isolated environments called containers. This guide will walk you through installing Docker on Ubuntu Server, configuring it properly, and getting started with containers.

## Prerequisites

- Ubuntu Server 20.04 LTS or newer
- A user with sudo privileges
- Internet connection

## Step 1: Update Your System

Before installing any new software, it's always a good practice to update your system:

\`\`\`bash
sudo apt update
sudo apt upgrade -y
\`\`\`

## Step 2: Install Required Dependencies

Install packages that allow apt to use repositories over HTTPS:

\`\`\`bash
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
\`\`\`

## Step 3: Add Docker's Official GPG Key

\`\`\`bash
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
\`\`\`

## Step 4: Set Up the Docker Repository

\`\`\`bash
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
\`\`\`

## Step 5: Install Docker Engine

Update the package database with the Docker packages from the newly added repo:

\`\`\`bash
sudo apt update
\`\`\`

Install Docker Engine, containerd, and Docker Compose:

\`\`\`bash
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
\`\`\`

## Step 6: Verify the Installation

Verify that Docker Engine is installed correctly by running the hello-world image:

\`\`\`bash
sudo docker run hello-world
\`\`\`

If successful, you'll see a message indicating that your installation is working correctly.

## Step 7: Configure Docker to Start on Boot

Enable Docker to start on system boot:

\`\`\`bash
sudo systemctl enable docker
\`\`\`

## Step 8: Add Your User to the Docker Group

To avoid typing sudo whenever you run the docker command, add your username to the docker group:

\`\`\`bash
sudo usermod -aG docker your-username
\`\`\`

Apply the new group membership by logging out and back in, or run:

\`\`\`bash
newgrp docker
\`\`\`

Verify you can run docker commands without sudo:

\`\`\`bash
docker run hello-world
\`\`\`

## Step 9: Configure Docker Daemon

Create a daemon.json file to configure Docker:

\`\`\`bash
sudo mkdir -p /etc/docker
sudo nano /etc/docker/daemon.json
\`\`\`

Add the following configuration (adjust as needed):

\`\`\`json
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "default-address-pools": [
    {"base": "172.17.0.0/16", "size": 24}
  ]
}
\`\`\`

Restart Docker to apply changes:

\`\`\`bash
sudo systemctl restart docker
\`\`\`

## Step 10: Set Up Docker Compose

Docker Compose is already installed with the docker-compose-plugin package. Verify its installation:

\`\`\`bash
docker compose version
\`\`\`

## Step 11: Running Your First Container

Let's run a simple web server container:

\`\`\`bash
docker run -d -p 80:80 --name webserver nginx
\`\`\`

This command:
- Runs an Nginx container in detached mode (-d)
- Maps port 80 of the container to port 80 on the host (-p 80:80)
- Names the container "webserver" (--name webserver)

Visit http://your-server-ip in a web browser to see the Nginx welcome page.

## Step 12: Basic Docker Commands

Here are some essential Docker commands to get you started:

- List running containers:
  \`\`\`bash
  docker ps
  \`\`\`

- List all containers (including stopped ones):
  \`\`\`bash
  docker ps -a
  \`\`\`

- Stop a container:
  \`\`\`bash
  docker stop webserver
  \`\`\`

- Start a container:
  \`\`\`bash
  docker start webserver
  \`\`\`

- Remove a container (must be stopped first):
  \`\`\`bash
  docker rm webserver
  \`\`\`

- List Docker images:
  \`\`\`bash
  docker images
  \`\`\`

- Pull an image from Docker Hub:
  \`\`\`bash
  docker pull ubuntu:20.04
  \`\`\`

## Step 13: Creating a Simple Docker Compose Application

Create a directory for your project:

\`\`\`bash
mkdir ~/docker-compose-demo
cd ~/docker-compose-demo
\`\`\`

Create a docker-compose.yml file:

\`\`\`bash
nano docker-compose.yml
\`\`\`

Add the following content:

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:latest
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html
    restart: always

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: mydb
      MYSQL_USER: user
      MYSQL_PASSWORD: password
    volumes:
      - mysql-data:/var/lib/mysql
    restart: always

volumes:
  mysql-data:
\`\`\`

Create an HTML directory and index file:

\`\`\`bash
mkdir -p html
echo '<h1>Hello from Docker Compose!</h1>' > html/index.html
\`\`\`

Start the services:

\`\`\`bash
docker compose up -d
\`\`\`

Visit http://your-server-ip:8080 to see your web page.

## Step 14: Docker Security Best Practices

1. **Keep Docker Updated**: Regularly update Docker to the latest version.

2. **Use Official Images**: Prefer official images from Docker Hub or trusted sources.

3. **Scan Images for Vulnerabilities**:
   \`\`\`bash
   docker scan your-image-name
   \`\`\`

4. **Limit Container Resources**:
   \`\`\`bash
   docker run --memory="512m" --cpus="1.0" nginx
   \`\`\`

5. **Use Non-Root Users**: Create Dockerfiles that use non-root users:
   \`\`\`dockerfile
   FROM ubuntu:20.04
   RUN useradd -ms /bin/bash appuser
   USER appuser
   \`\`\`

6. **Use Docker Content Trust**:
   \`\`\`bash
   export DOCKER_CONTENT_TRUST=1
   \`\`\`

## Conclusion

You've successfully installed Docker on your Ubuntu Server and learned the basics of container management. Docker provides a powerful platform for developing, shipping, and running applications in isolated environments, making deployment more consistent and efficient.

As you continue your Docker journey, explore Docker networks, volumes, and more advanced Docker Compose configurations to build complex, multi-container applications.

Happy containerizing!
      `
    },
    id: {
      title: "Instalasi dan Pengaturan Docker di Server Ubuntu",
      excerpt: "Panduan lengkap untuk menginstal Docker di Server Ubuntu, mengkonfigurasinya dengan benar, dan menjalankan kontainer pertama Anda dengan praktik terbaik untuk keamanan dan kinerja.",
      content: `
# Instalasi dan Pengaturan Docker di Server Ubuntu

Docker telah menjadi alat penting bagi pengembang dan administrator sistem, memungkinkan aplikasi dikemas dan dijalankan dalam lingkungan terisolasi yang disebut kontainer. Panduan ini akan memandu Anda melalui instalasi Docker di Server Ubuntu, mengkonfigurasinya dengan benar, dan memulai dengan kontainer.

## Prasyarat

- Server Ubuntu 20.04 LTS atau lebih baru
- Pengguna dengan hak akses sudo
- Koneksi internet

## Langkah 1: Perbarui Sistem Anda

Sebelum menginstal perangkat lunak baru, selalu praktik yang baik untuk memperbarui sistem Anda:

\`\`\`bash
sudo apt update
sudo apt upgrade -y
\`\`\`

## Langkah 2: Instal Dependensi yang Diperlukan

Instal paket yang memungkinkan apt menggunakan repositori melalui HTTPS:

\`\`\`bash
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
\`\`\`

## Langkah 3: Tambahkan Kunci GPG Resmi Docker

\`\`\`bash
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
\`\`\`

## Langkah 4: Siapkan Repositori Docker

\`\`\`bash
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
\`\`\`

## Langkah 5: Instal Docker Engine

Perbarui database paket dengan paket Docker dari repo yang baru ditambahkan:

\`\`\`bash
sudo apt update
\`\`\`

Instal Docker Engine, containerd, dan Docker Compose:

\`\`\`bash
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
\`\`\`

## Langkah 6: Verifikasi Instalasi

Verifikasi bahwa Docker Engine diinstal dengan benar dengan menjalankan image hello-world:

\`\`\`bash
sudo docker run hello-world
\`\`\`

Jika berhasil, Anda akan melihat pesan yang menunjukkan bahwa instalasi Anda berfungsi dengan benar.

## Langkah 7: Konfigurasi Docker untuk Mulai saat Boot

Enable Docker to start on system boot:

\`\`\`bash
sudo systemctl enable docker
\`\`\`

## Langkah 8: Tambahkan Your User to the Docker Group

To avoid typing sudo whenever you run the docker command, add your username to the docker group:

\`\`\`bash
sudo usermod -aG docker your-username
\`\`\`

Apply the new group membership by logging out and back in, or run:

\`\`\`bash
newgrp docker
\`\`\`

Verify you can run docker commands without sudo:

\`\`\`bash
docker run hello-world
\`\`\`

## Langkah 9: Konfigurasi Docker Daemon

Create a daemon.json file to configure Docker:

\`\`\`bash
sudo mkdir -p /etc/docker
sudo nano /etc/docker/daemon.json
\`\`\`

Add the following configuration (adjust as needed):

\`\`\`json
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "default-address-pools": [
    {"base": "172.17.0.0/16", "size": 24}
  ]
}
\`\`\`

Restart Docker to apply changes:

\`\`\`bash
sudo systemctl restart docker
\`\`\`

## Langkah 10: Set Up Docker Compose

Docker Compose is already installed with the docker-compose-plugin package. Verify its installation:

\`\`\`bash
docker compose version
\`\`\`

## Langkah 11: Running Your First Container

Let's run a simple web server container:

\`\`\`bash
docker run -d -p 80:80 --name webserver nginx
\`\`\`

This command:
- Runs an Nginx container in detached mode (-d)
- Maps port 80 of the container to port 80 on the host (-p 80:80)
- Names the container "webserver" (--name webserver)

Visit http://your-server-ip in a web browser to see the Nginx welcome page.

## Langkah 12: Basic Docker Commands

Here are some essential Docker commands to get you started:

- List running containers:
  \`\`\`bash
  docker ps
  \`\`\`

- List all containers (including stopped ones):
  \`\`\`bash
  docker ps -a
  \`\`\`

- Stop a container:
  \`\`\`bash
  docker stop webserver
  \`\`\`

- Start a container:
  \`\`\`bash
  docker start webserver
  \`\`\`

- Remove a container (must be stopped first):
  \`\`\`bash
  docker rm webserver
  \`\`\`

- List Docker images:
  \`\`\`bash
  docker images
  \`\`\`

- Pull an image from Docker Hub:
  \`\`\`bash
  docker pull ubuntu:20.04
  \`\`\`

## Langkah 13: Creating a Simple Docker Compose Application

Create a directory for your project:

\`\`\`bash
mkdir ~/docker-compose-demo
cd ~/docker-compose-demo
\`\`\`

Create a docker-compose.yml file:

\`\`\`bash
nano docker-compose.yml
\`\`\`

Add the following content:

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:latest
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html
    restart: always

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: mydb
      MYSQL_USER: user
      MYSQL_PASSWORD: password
    volumes:
      - mysql-data:/var/lib/mysql
    restart: always

volumes:
  mysql-data:
\`\`\`

Create an HTML directory and index file:

\`\`\`bash
mkdir -p html
echo '<h1>Hello from Docker Compose!</h1>' > html/index.html
\`\`\`

Start the services:

\`\`\`bash
docker compose up -d
\`\`\`

Visit http://your-server-ip:8080 to see your web page.

## Langkah 14: Docker Security Best Practices

1. **Keep Docker Updated**: Regularly update Docker to the latest version.

2. **Use Official Images**: Prefer official images from Docker Hub or trusted sources.

3. **Scan Images for Vulnerabilities**:
   \`\`\`bash
   docker scan your-image-name
   \`\`\`

4. **Limit Container Resources**:
   \`\`\`bash
   docker run --memory="512m" --cpus="1.0" nginx
   \`\`\`

5. **Use Non-Root Users**: Create Dockerfiles that use non-root users:
   \`\`\`dockerfile
   FROM ubuntu:20.04
   RUN useradd -ms /bin/bash appuser
   USER appuser
   \`\`\`

6. **Use Docker Content Trust**:
   \`\`\`bash
   export DOCKER_CONTENT_TRUST=1
   \`\`\`

## Kesimpulan

Anda telah berhasil menginstal Docker di your Ubuntu Server and learned the basics of container management. Docker provides a powerful platform for developing, shipping, and running applications in isolated environments, making deployment more consistent and efficient.

As you continue your Docker journey, explore Docker networks, volumes, and more advanced Docker Compose configurations to build complex, multi-container applications.

Happy containerizing!
      `
    }
  },
  author: "Developer Team",
  date: "2023-12-15",
  coverImage: "/images/projects/docker-ubuntu.jpg",
  tags: ["Docker", "Ubuntu", "DevOps", "Containers", "Server"],
  readTime: {
    en: "12 min",
    id: "12 menit"
  }
}; 