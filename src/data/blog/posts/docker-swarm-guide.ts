import type { I18nBlogPost } from '../types';

export const dockerSwarmGuidePost: I18nBlogPost = {
  id: "docker-swarm-guide",
  slug: "docker-swarm-guide-container-orchestration",
  translations: {
    en: {
      title: "Docker Swarm Guide: Container Orchestration Made Simple",
      excerpt: "Learn how to use Docker Swarm to orchestrate and scale your containerized applications across multiple hosts.",
      content: `
# Docker Swarm Guide: Container Orchestration Made Simple

Docker Swarm is Docker's native clustering and orchestration solution that turns a group of Docker hosts into a single virtual server. It allows you to deploy and manage containerized applications across multiple machines with ease.

## What is Docker Swarm?

Docker Swarm is an orchestration management tool that enables the creation and management of a cluster of Docker nodes. It provides a way to define the desired state of your services, and the Swarm manager works to maintain that state.

## Why Use Docker Swarm?

- **Native Docker Integration**: Built into the Docker Engine
- **Simplicity**: Easy to set up and manage
- **Declarative Service Model**: Define services in a declarative way
- **Scaling**: Easily scale services up or down
- **Load Balancing**: Built-in load balancing
- **Service Discovery**: Automatic service discovery
- **Rolling Updates**: Zero-downtime updates
- **High Availability**: Manager node replication for fault tolerance

## Docker Swarm Architecture

Docker Swarm operates in a manager-worker architecture:

1. **Manager Nodes**: Control the swarm and orchestrate workloads
2. **Worker Nodes**: Execute tasks assigned by manager nodes

### Manager Nodes

Manager nodes handle the following responsibilities:
- Maintain cluster state
- Schedule services
- Serve Swarm API endpoints
- Orchestrate worker nodes

For high availability, it's recommended to have multiple manager nodes (3, 5, or 7).

### Worker Nodes

Worker nodes are responsible for:
- Running containers
- Reporting status back to managers
- No decision-making capabilities

## Setting Up a Docker Swarm

### Prerequisites

- Docker Engine installed on all hosts
- Network connectivity between all hosts
- TCP port 2377 open for cluster management
- TCP and UDP port 7946 open for node communication
- UDP port 4789 open for overlay network traffic

### Initialize a Swarm

On the first manager node:

\`\`\`bash
docker swarm init --advertise-addr <MANAGER-IP>
\`\`\`

This command initializes a new swarm and makes the current node a manager.

### Add Manager Nodes

The initialization outputs a command to add more manager nodes:

\`\`\`bash
docker swarm join-token manager
\`\`\`

Run the provided command on nodes you want to add as managers.

### Add Worker Nodes

To add worker nodes:

\`\`\`bash
docker swarm join-token worker
\`\`\`

Run the provided command on nodes you want to add as workers.

### List Nodes in the Swarm

\`\`\`bash
docker node ls
\`\`\`

## Managing Services in Docker Swarm

### Create a Service

\`\`\`bash
docker service create --name my-web --replicas 3 --publish 80:80 nginx
\`\`\`

This creates a service named "my-web" with 3 replicas, exposing port 80.

### List Services

\`\`\`bash
docker service ls
\`\`\`

### Inspect a Service

\`\`\`bash
docker service inspect my-web
\`\`\`

### View Service Logs

\`\`\`bash
docker service logs my-web
\`\`\`

### Scale a Service

\`\`\`bash
docker service scale my-web=5
\`\`\`

This scales the "my-web" service to 5 replicas.

### Update a Service

\`\`\`bash
docker service update --image nginx:alpine my-web
\`\`\`

This updates the "my-web" service to use the nginx:alpine image.

### Remove a Service

\`\`\`bash
docker service rm my-web
\`\`\`

## Docker Swarm Networking

Docker Swarm provides several network types:

### Overlay Networks

Overlay networks enable container-to-container communication across nodes:

\`\`\`bash
docker network create --driver overlay my-network
\`\`\`

### Attach Services to Networks

\`\`\`bash
docker service create --name my-web --network my-network nginx
\`\`\`

### Ingress Network

The ingress network is a special overlay network that facilitates load balancing for services published to the outside world.

## Deploying Stacks with Docker Compose

Docker Swarm can deploy entire application stacks using Docker Compose files:

### Example docker-compose.yml

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:alpine
    ports:
      - "80:80"
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
      restart_policy:
        condition: on-failure
        
  db:
    image: postgres:13
    volumes:
      - db-data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: example
    deploy:
      placement:
        constraints:
          - "node.role==manager"
          
volumes:
  db-data:
\`\`\`

### Deploy a Stack

\`\`\`bash
docker stack deploy -c docker-compose.yml my-stack
\`\`\`

### List Stacks

\`\`\`bash
docker stack ls
\`\`\`

### List Services in a Stack

\`\`\`bash
docker stack services my-stack
\`\`\`

### Remove a Stack

\`\`\`bash
docker stack rm my-stack
\`\`\`

## Advanced Docker Swarm Features

### Placement Constraints

Control where services run:

\`\`\`yaml
deploy:
  placement:
    constraints:
      - "node.role==manager"
      - "node.labels.region==us-west"
\`\`\`

### Resource Constraints

Limit resources for services:

\`\`\`yaml
deploy:
  resources:
    limits:
      cpus: '0.5'
      memory: 512M
    reservations:
      cpus: '0.1'
      memory: 128M
\`\`\`

### Update Configurations

Configure how services update:

\`\`\`yaml
deploy:
  update_config:
    parallelism: 2
    delay: 10s
    order: start-first
\`\`\`

### Restart Policies

Define restart behavior:

\`\`\`yaml
deploy:
  restart_policy:
    condition: on-failure
    delay: 5s
    max_attempts: 3
    window: 120s
\`\`\`

## Docker Swarm Secrets

Securely manage sensitive data:

### Create a Secret

\`\`\`bash
echo "my-secret-data" | docker secret create my-secret -
\`\`\`

Or from a file:

\`\`\`bash
docker secret create my-secret ./secret-file.txt
\`\`\`

### Use Secrets in Services

\`\`\`bash
docker service create --name my-web --secret my-secret nginx
\`\`\`

In Docker Compose:

\`\`\`yaml
services:
  web:
    image: nginx
    secrets:
      - my-secret
      
secrets:
  my-secret:
    external: true
\`\`\`

## Docker Swarm Configs

Store non-sensitive configuration:

### Create a Config

\`\`\`bash
docker config create nginx-conf ./nginx.conf
\`\`\`

### Use Configs in Services

\`\`\`bash
docker service create --name my-web --config src=nginx-conf,target=/etc/nginx/nginx.conf nginx
\`\`\`

In Docker Compose:

\`\`\`yaml
services:
  web:
    image: nginx
    configs:
      - source: nginx-conf
        target: /etc/nginx/nginx.conf
      
configs:
  nginx-conf:
    file: ./nginx.conf
\`\`\`

## Monitoring Docker Swarm

### Service Health

\`\`\`bash
docker service ps my-web
\`\`\`

### Node Status

\`\`\`bash
docker node ls
\`\`\`

### System-wide Information

\`\`\`bash
docker system df
\`\`\`

### External Monitoring Tools

- Prometheus for metrics collection
- Grafana for visualization
- cAdvisor for container metrics
- Node Exporter for host metrics

## High Availability and Fault Tolerance

### Manager Node Quorum

For fault tolerance, follow the N/2+1 rule for manager nodes:
- 1 manager: No fault tolerance
- 3 managers: Tolerates 1 failure
- 5 managers: Tolerates 2 failures
- 7 managers: Tolerates 3 failures

### Manager Node Backup

Backup Swarm state:

\`\`\`bash
tar -czf swarm-backup.tar.gz /var/lib/docker/swarm/
\`\`\`

### Worker Node Failure

Worker node failures don't affect the Swarm's ability to function. The manager will reschedule containers from failed nodes to healthy ones.

## Best Practices for Docker Swarm

1. **Manager Node Sizing**: Use 3, 5, or 7 manager nodes for high availability

2. **Manager/Worker Separation**: Dedicate nodes as either managers or workers for better resource allocation

3. **Node Labels**: Use labels to organize nodes and control service placement

4. **Resource Constraints**: Always set resource limits to prevent resource contention

5. **Network Segmentation**: Use multiple overlay networks to isolate services

6. **Secrets Management**: Use Docker secrets for sensitive data

7. **Regular Backups**: Back up the Swarm state regularly

8. **Monitoring**: Implement comprehensive monitoring

9. **Rolling Updates**: Use rolling updates to avoid downtime

10. **Health Checks**: Implement health checks for all services

## Docker Swarm vs. Kubernetes

| Feature | Docker Swarm | Kubernetes |
|---------|--------------|------------|
| Ease of setup | Simple | More complex |
| Learning curve | Gentle | Steeper |
| Feature set | Focused | Comprehensive |
| Scaling | Good | Excellent |
| Community | Smaller | Very large |
| Integration | Native Docker | Requires additional tools |
| Auto-healing | Basic | Advanced |
| Service discovery | Built-in | More configurable |
| Load balancing | Built-in | More options |

## Conclusion

Docker Swarm provides a simple yet powerful way to orchestrate containerized applications across multiple hosts. Its native integration with Docker makes it an excellent choice for teams already familiar with Docker who need orchestration capabilities without the complexity of Kubernetes.

Whether you're running a small production environment or need a straightforward way to manage container deployments, Docker Swarm offers the essential features needed for container orchestration while maintaining the simplicity that Docker is known for.

## Further Resources

- [Official Docker Swarm Documentation](https://docs.docker.com/engine/swarm/)
- [Docker Compose File Reference](https://docs.docker.com/compose/compose-file/)
- [Docker Service Create Reference](https://docs.docker.com/engine/reference/commandline/service_create/)
`,
    },
    id: {
      title: "Panduan Docker Swarm: Orkestrasi Container dengan Mudah",
      excerpt: "Pelajari cara menggunakan Docker Swarm untuk mengorkestrasi dan menskalakan aplikasi terkontainerisasi Anda di beberapa host.",
      content: `
# Panduan Docker Swarm: Orkestrasi Container dengan Mudah

Docker Swarm adalah solusi clustering dan orkestrasi native Docker yang mengubah sekelompok host Docker menjadi satu server virtual. Ini memungkinkan Anda menerapkan dan mengelola aplikasi terkontainerisasi di beberapa mesin dengan mudah.

## Apa itu Docker Swarm?

Docker Swarm adalah alat manajemen orkestrasi yang memungkinkan pembuatan dan pengelolaan cluster node Docker. Ini menyediakan cara untuk mendefinisikan keadaan yang diinginkan dari layanan Anda, dan Swarm manager bekerja untuk mempertahankan keadaan tersebut.

## Mengapa Menggunakan Docker Swarm?

- **Integrasi Docker Native**: Dibangun ke dalam Docker Engine
- **Kesederhanaan**: Mudah diatur dan dikelola
- **Model Layanan Deklaratif**: Mendefinisikan layanan dengan cara deklaratif
- **Penskalaan**: Mudah menskalakan layanan naik atau turun
- **Penyeimbangan Beban**: Penyeimbangan beban bawaan
- **Penemuan Layanan**: Penemuan layanan otomatis
- **Pembaruan Bergulir**: Pembaruan tanpa downtime
- **Ketersediaan Tinggi**: Replikasi node manager untuk toleransi kesalahan

## Arsitektur Docker Swarm

Docker Swarm beroperasi dalam arsitektur manager-worker:

1. **Node Manager**: Mengontrol swarm dan mengorkestrasi beban kerja
2. **Node Worker**: Menjalankan tugas yang ditugaskan oleh node manager

### Node Manager

Node manager menangani tanggung jawab berikut:
- Mempertahankan status cluster
- Menjadwalkan layanan
- Melayani endpoint API Swarm
- Mengorkestrasi node worker

Untuk ketersediaan tinggi, disarankan memiliki beberapa node manager (3, 5, atau 7).

### Node Worker

Node worker bertanggung jawab untuk:
- Menjalankan container
- Melaporkan status kembali ke manager
- Tidak memiliki kemampuan pengambilan keputusan

## Menyiapkan Docker Swarm

### Prasyarat

- Docker Engine terinstal di semua host
- Konektivitas jaringan antara semua host
- Port TCP 2377 terbuka untuk manajemen cluster
- Port TCP dan UDP 7946 terbuka untuk komunikasi node
- Port UDP 4789 terbuka untuk lalu lintas jaringan overlay

### Inisialisasi Swarm

Pada node manager pertama:

\`\`\`bash
docker swarm init --advertise-addr <MANAGER-IP>
\`\`\`

Perintah ini menginisialisasi swarm baru dan menjadikan node saat ini sebagai manager.

### Menambahkan Node Manager

Inisialisasi menghasilkan perintah untuk menambahkan lebih banyak node manager:

\`\`\`bash
docker swarm join-token manager
\`\`\`

Jalankan perintah yang diberikan pada node yang ingin Anda tambahkan sebagai manager.

### Menambahkan Node Worker

Untuk menambahkan node worker:

\`\`\`bash
docker swarm join-token worker
\`\`\`

Jalankan perintah yang diberikan pada node yang ingin Anda tambahkan sebagai worker.

### Daftar Node dalam Swarm

\`\`\`bash
docker node ls
\`\`\`

## Mengelola Layanan di Docker Swarm

### Membuat Layanan

\`\`\`bash
docker service create --name my-web --replicas 3 --publish 80:80 nginx
\`\`\`

Ini membuat layanan bernama "my-web" dengan 3 replika, mengekspos port 80.

### Daftar Layanan

\`\`\`bash
docker service ls
\`\`\`

### Memeriksa Layanan

\`\`\`bash
docker service inspect my-web
\`\`\`

### Melihat Log Layanan

\`\`\`bash
docker service logs my-web
\`\`\`

### Menskalakan Layanan

\`\`\`bash
docker service scale my-web=5
\`\`\`

Ini menskalakan layanan "my-web" menjadi 5 replika.

### Memperbarui Layanan

\`\`\`bash
docker service update --image nginx:alpine my-web
\`\`\`

Ini memperbarui layanan "my-web" untuk menggunakan image nginx:alpine.

### Menghapus Layanan

\`\`\`bash
docker service rm my-web
\`\`\`

## Jaringan Docker Swarm

Docker Swarm menyediakan beberapa jenis jaringan:

### Jaringan Overlay

Jaringan overlay memungkinkan komunikasi container-ke-container di seluruh node:

\`\`\`bash
docker network create --driver overlay my-network
\`\`\`

### Melampirkan Layanan ke Jaringan

\`\`\`bash
docker service create --name my-web --network my-network nginx
\`\`\`

### Jaringan Ingress

Jaringan ingress adalah jaringan overlay khusus yang memfasilitasi penyeimbangan beban untuk layanan yang dipublikasikan ke dunia luar.

## Menerapkan Stack dengan Docker Compose

Docker Swarm dapat menerapkan seluruh stack aplikasi menggunakan file Docker Compose:

### Contoh docker-compose.yml

\`\`\`yaml
version: '3'

services:
  web:
    image: nginx:alpine
    ports:
      - "80:80"
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
      restart_policy:
        condition: on-failure
        
  db:
    image: postgres:13
    volumes:
      - db-data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: example
    deploy:
      placement:
        constraints:
          - "node.role==manager"
          
volumes:
  db-data:
\`\`\`

### Menerapkan Stack

\`\`\`bash
docker stack deploy -c docker-compose.yml my-stack
\`\`\`

### Daftar Stack

\`\`\`bash
docker stack ls
\`\`\`

### Daftar Layanan dalam Stack

\`\`\`bash
docker stack services my-stack
\`\`\`

### Menghapus Stack

\`\`\`bash
docker stack rm my-stack
\`\`\`

## Fitur Lanjutan Docker Swarm

### Batasan Penempatan

Mengontrol di mana layanan berjalan:

\`\`\`yaml
deploy:
  placement:
    constraints:
      - "node.role==manager"
      - "node.labels.region==us-west"
\`\`\`

### Batasan Sumber Daya

Membatasi sumber daya untuk layanan:

\`\`\`yaml
deploy:
  resources:
    limits:
      cpus: '0.5'
      memory: 512M
    reservations:
      cpus: '0.1'
      memory: 128M
\`\`\`

### Konfigurasi Pembaruan

Mengonfigurasi bagaimana layanan diperbarui:

\`\`\`yaml
deploy:
  update_config:
    parallelism: 2
    delay: 10s
    order: start-first
\`\`\`

### Kebijakan Restart

Mendefinisikan perilaku restart:

\`\`\`yaml
deploy:
  restart_policy:
    condition: on-failure
    delay: 5s
    max_attempts: 3
    window: 120s
\`\`\`

## Rahasia Docker Swarm

Mengelola data sensitif dengan aman:

### Membuat Rahasia

\`\`\`bash
echo "my-secret-data" | docker secret create my-secret -
\`\`\`

Atau dari file:

\`\`\`bash
docker secret create my-secret ./secret-file.txt
\`\`\`

### Menggunakan Rahasia dalam Layanan

\`\`\`bash
docker service create --name my-web --secret my-secret nginx
\`\`\`

Dalam Docker Compose:

\`\`\`yaml
services:
  web:
    image: nginx
    secrets:
      - my-secret
      
secrets:
  my-secret:
    external: true
\`\`\`

## Konfigurasi Docker Swarm

Menyimpan konfigurasi yang tidak sensitif:

### Membuat Konfigurasi

\`\`\`bash
docker config create nginx-conf ./nginx.conf
\`\`\`

### Menggunakan Konfigurasi dalam Layanan

\`\`\`bash
docker service create --name my-web --config src=nginx-conf,target=/etc/nginx/nginx.conf nginx
\`\`\`

Dalam Docker Compose:

\`\`\`yaml
services:
  web:
    image: nginx
    configs:
      - source: nginx-conf
        target: /etc/nginx/nginx.conf
      
configs:
  nginx-conf:
    file: ./nginx.conf
\`\`\`

## Memantau Docker Swarm

### Kesehatan Layanan

\`\`\`bash
docker service ps my-web
\`\`\`

### Status Node

\`\`\`bash
docker node ls
\`\`\`

### Informasi Seluruh Sistem

\`\`\`bash
docker system df
\`\`\`

### Alat Pemantauan Eksternal

- Prometheus untuk pengumpulan metrik
- Grafana untuk visualisasi
- cAdvisor untuk metrik container
- Node Exporter untuk metrik host

## Ketersediaan Tinggi dan Toleransi Kesalahan

### Kuorum Node Manager

Untuk toleransi kesalahan, ikuti aturan N/2+1 untuk node manager:
- 1 manager: Tidak ada toleransi kesalahan
- 3 manager: Mentolerir 1 kegagalan
- 5 manager: Mentolerir 2 kegagalan
- 7 manager: Mentolerir 3 kegagalan

### Backup Node Manager

Backup status Swarm:

\`\`\`bash
tar -czf swarm-backup.tar.gz /var/lib/docker/swarm/
\`\`\`

### Kegagalan Node Worker

Kegagalan node worker tidak memengaruhi kemampuan Swarm untuk berfungsi. Manager akan menjadwalkan ulang container dari node yang gagal ke node yang sehat.

## Praktik Terbaik untuk Docker Swarm

1. **Ukuran Node Manager**: Gunakan 3, 5, atau 7 node manager untuk ketersediaan tinggi

2. **Pemisahan Manager/Worker**: Dedikasikan node sebagai manager atau worker untuk alokasi sumber daya yang lebih baik

3. **Label Node**: Gunakan label untuk mengatur node dan mengontrol penempatan layanan

4. **Batasan Sumber Daya**: Selalu tetapkan batas sumber daya untuk mencegah perebutan sumber daya

5. **Segmentasi Jaringan**: Gunakan beberapa jaringan overlay untuk mengisolasi layanan

6. **Manajemen Rahasia**: Gunakan rahasia Docker untuk data sensitif

7. **Backup Rutin**: Backup status Swarm secara teratur

8. **Pemantauan**: Terapkan pemantauan komprehensif

9. **Pembaruan Bergulir**: Gunakan pembaruan bergulir untuk menghindari downtime

10. **Pemeriksaan Kesehatan**: Terapkan pemeriksaan kesehatan untuk semua layanan

## Docker Swarm vs. Kubernetes

| Fitur | Docker Swarm | Kubernetes |
|---------|--------------|------------|
| Kemudahan pengaturan | Sederhana | Lebih kompleks |
| Kurva pembelajaran | Lembut | Lebih curam |
| Set fitur | Terfokus | Komprehensif |
| Penskalaan | Baik | Sangat baik |
| Komunitas | Lebih kecil | Sangat besar |
| Integrasi | Docker native | Memerlukan alat tambahan |
| Auto-healing | Dasar | Lanjutan |
| Penemuan layanan | Bawaan | Lebih dapat dikonfigurasi |
| Penyeimbangan beban | Bawaan | Lebih banyak pilihan |

## Kesimpulan

Docker Swarm menyediakan cara yang sederhana namun kuat untuk mengorkestrasi aplikasi terkontainerisasi di beberapa host. Integrasi nativenya dengan Docker menjadikannya pilihan yang sangat baik untuk tim yang sudah familiar dengan Docker yang membutuhkan kemampuan orkestrasi tanpa kompleksitas Kubernetes.

Baik Anda menjalankan lingkungan produksi kecil atau membutuhkan cara yang mudah untuk mengelola penerapan container, Docker Swarm menawarkan fitur-fitur penting yang diperlukan untuk orkestrasi container sambil mempertahankan kesederhanaan yang dikenal dari Docker.

## Sumber Daya Lebih Lanjut

- [Dokumentasi Resmi Docker Swarm](https://docs.docker.com/engine/swarm/)
- [Referensi File Docker Compose](https://docs.docker.com/compose/compose-file/)
- [Referensi Docker Service Create](https://docs.docker.com/engine/reference/commandline/service_create/)
`,
    },
  },
  author: "Rusman Pranoto",
  date: "2024-02-05",
  coverImage: "/images/blog/docker-swarm.svg",
  tags: ["docker", "swarm", "orchestration", "clustering", "devops"],
  readTime: {
    en: "20 min read",
    id: "20 menit membaca"
  }
};