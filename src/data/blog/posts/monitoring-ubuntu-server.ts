import type { I18nBlogPost } from '../types';

export const monitoringUbuntuServerPost: I18nBlogPost = {
  id: "monitoring-ubuntu-server",
  slug: "setting-up-monitoring-ubuntu-server",
  translations: {
    en: {
      title: "Setting Up Monitoring on Ubuntu Server",
      excerpt: "A comprehensive guide to setting up monitoring tools on Ubuntu Server, including Prometheus, Grafana, and Node Exporter for effective system and application monitoring.",
      content: `
# Setting Up Monitoring on Ubuntu Server

Effective monitoring is crucial for maintaining the health and performance of your Ubuntu servers. This guide will walk you through setting up a comprehensive monitoring stack using Prometheus, Grafana, and Node Exporter to monitor system metrics, visualize data, and set up alerts.

## Prerequisites

- Ubuntu Server 20.04 LTS or newer
- A user with sudo privileges
- Internet connection
- Basic knowledge of Linux commands

## Step 1: Update Your System

Before installing any new software, update your system:

\`\`\`bash
sudo apt update
sudo apt upgrade -y
\`\`\`

## Step 2: Install Node Exporter

Node Exporter collects hardware and OS metrics from your Ubuntu server.

1. Download the latest Node Exporter:

\`\`\`bash
wget https://github.com/prometheus/node_exporter/releases/download/v1.6.1/node_exporter-1.6.1.linux-amd64.tar.gz
\`\`\`

2. Extract the archive:

\`\`\`bash
tar xvfz node_exporter-1.6.1.linux-amd64.tar.gz
\`\`\`

3. Move the binary to a standard location:

\`\`\`bash
sudo mv node_exporter-1.6.1.linux-amd64/node_exporter /usr/local/bin/
\`\`\`

4. Create a system user for Node Exporter:

\`\`\`bash
sudo useradd --no-create-home --shell /bin/false node_exporter
sudo chown node_exporter:node_exporter /usr/local/bin/node_exporter
\`\`\`

5. Create a systemd service file:

\`\`\`bash
sudo nano /etc/systemd/system/node_exporter.service
\`\`\`

Add the following content:

\`\`\`ini
[Unit]
Description=Node Exporter
Wants=network-online.target
After=network-online.target

[Service]
User=node_exporter
Group=node_exporter
Type=simple
ExecStart=/usr/local/bin/node_exporter

[Install]
WantedBy=multi-user.target
\`\`\`

6. Start and enable the Node Exporter service:

\`\`\`bash
sudo systemctl daemon-reload
sudo systemctl start node_exporter
sudo systemctl enable node_exporter
\`\`\`

7. Verify that Node Exporter is running:

\`\`\`bash
sudo systemctl status node_exporter
\`\`\`

Node Exporter will be accessible at http://your-server-ip:9100/metrics

## Step 3: Install Prometheus

Prometheus is a monitoring system and time series database that will collect and store metrics.

1. Create a system user for Prometheus:

\`\`\`bash
sudo useradd --no-create-home --shell /bin/false prometheus
\`\`\`

2. Create directories for Prometheus:

\`\`\`bash
sudo mkdir /etc/prometheus
sudo mkdir /var/lib/prometheus
sudo chown prometheus:prometheus /etc/prometheus
sudo chown prometheus:prometheus /var/lib/prometheus
\`\`\`

3. Download Prometheus:

\`\`\`bash
wget https://github.com/prometheus/prometheus/releases/download/v2.46.0/prometheus-2.46.0.linux-amd64.tar.gz
\`\`\`

4. Extract the archive:

\`\`\`bash
tar xvfz prometheus-2.46.0.linux-amd64.tar.gz
\`\`\`

5. Copy the binaries and set permissions:

\`\`\`bash
sudo cp prometheus-2.46.0.linux-amd64/prometheus /usr/local/bin/
sudo cp prometheus-2.46.0.linux-amd64/promtool /usr/local/bin/
sudo chown prometheus:prometheus /usr/local/bin/prometheus
sudo chown prometheus:prometheus /usr/local/bin/promtool
\`\`\`

6. Copy the configuration files:

\`\`\`bash
sudo cp -r prometheus-2.46.0.linux-amd64/consoles /etc/prometheus
sudo cp -r prometheus-2.46.0.linux-amd64/console_libraries /etc/prometheus
sudo chown -R prometheus:prometheus /etc/prometheus/consoles
sudo chown -R prometheus:prometheus /etc/prometheus/console_libraries
\`\`\`

7. Create a Prometheus configuration file:

\`\`\`bash
sudo nano /etc/prometheus/prometheus.yml
\`\`\`

Add the following content:

\`\`\`yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    scrape_interval: 5s
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node_exporter'
    scrape_interval: 5s
    static_configs:
      - targets: ['localhost:9100']
\`\`\`

8. Set the correct ownership:

\`\`\`bash
sudo chown prometheus:prometheus /etc/prometheus/prometheus.yml
\`\`\`

9. Create a systemd service file for Prometheus:

\`\`\`bash
sudo nano /etc/systemd/system/prometheus.service
\`\`\`

Add the following content:

\`\`\`ini
[Unit]
Description=Prometheus
Wants=network-online.target
After=network-online.target

[Service]
User=prometheus
Group=prometheus
Type=simple
ExecStart=/usr/local/bin/prometheus \
    --config.file /etc/prometheus/prometheus.yml \
    --storage.tsdb.path /var/lib/prometheus/ \
    --web.console.templates=/etc/prometheus/consoles \
    --web.console.libraries=/etc/prometheus/console_libraries

[Install]
WantedBy=multi-user.target
\`\`\`

10. Start and enable Prometheus:

\`\`\`bash
sudo systemctl daemon-reload
sudo systemctl start prometheus
sudo systemctl enable prometheus
\`\`\`

11. Verify that Prometheus is running:

\`\`\`bash
sudo systemctl status prometheus
\`\`\`

Prometheus will be accessible at http://your-server-ip:9090

## Step 4: Install Grafana

Grafana provides beautiful visualizations for your metrics.

1. Install dependencies:

\`\`\`bash
sudo apt install -y software-properties-common
\`\`\`

2. Add the Grafana GPG key:

\`\`\`bash
wget -q -O - https://packages.grafana.com/gpg.key | sudo apt-key add -
\`\`\`

3. Add the Grafana repository:

\`\`\`bash
sudo add-apt-repository "deb https://packages.grafana.com/oss/deb stable main"
\`\`\`

4. Update and install Grafana:

\`\`\`bash
sudo apt update
sudo apt install -y grafana
\`\`\`

5. Start and enable Grafana:

\`\`\`bash
sudo systemctl start grafana-server
sudo systemctl enable grafana-server
\`\`\`

6. Verify that Grafana is running:

\`\`\`bash
sudo systemctl status grafana-server
\`\`\`

Grafana will be accessible at http://your-server-ip:3000

Default login credentials:
- Username: admin
- Password: admin

You'll be prompted to change the password on first login.

## Step 5: Configure Grafana

1. Log in to Grafana at http://your-server-ip:3000

2. Add Prometheus as a data source:
   - Click on "Configuration" (gear icon) in the sidebar
   - Select "Data Sources"
   - Click "Add data source"
   - Select "Prometheus"
   - Set the URL to http://localhost:9090
   - Click "Save & Test"

3. Import a dashboard:
   - Click on the "+" icon in the sidebar
   - Select "Import"
   - Enter dashboard ID 1860 (Node Exporter Full dashboard)
   - Click "Load"
   - Select your Prometheus data source
   - Click "Import"

You now have a comprehensive dashboard showing system metrics!

## Step 6: Set Up Basic Alerting

1. Create an alert rule in Grafana:
   - Navigate to your dashboard
   - Click on a panel title
   - Select "Edit"
   - Go to the "Alert" tab
   - Configure conditions (e.g., CPU usage > 80% for 5 minutes)
   - Set notification channel (email, Slack, etc.)
   - Save the alert

## Step 7: Secure Your Monitoring Stack

1. Set up a firewall:

\`\`\`bash
sudo apt install -y ufw
sudo ufw allow ssh
sudo ufw allow 3000/tcp  # Grafana
sudo ufw enable
\`\`\`

2. Use a reverse proxy (Nginx) for added security:

\`\`\`bash
sudo apt install -y nginx
\`\`\`

3. Create an Nginx configuration for Grafana:

\`\`\`bash
sudo nano /etc/nginx/sites-available/grafana
\`\`\`

Add the following content:

\`\`\`nginx
server {
    listen 80;
    server_name monitoring.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
\`\`\`

4. Enable the site and restart Nginx:

\`\`\`bash
sudo ln -s /etc/nginx/sites-available/grafana /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

## Step 8: Additional Monitoring Options

1. **Monitor specific services** by adding exporters:
   - MySQL Exporter for MySQL/MariaDB databases
   - Redis Exporter for Redis servers
   - NGINX Exporter for NGINX web servers

2. **Set up Alertmanager** for more advanced alerting:

\`\`\`bash
wget https://github.com/prometheus/alertmanager/releases/download/v0.25.0/alertmanager-0.25.0.linux-amd64.tar.gz
tar xvfz alertmanager-0.25.0.linux-amd64.tar.gz
sudo cp alertmanager-0.25.0.linux-amd64/alertmanager /usr/local/bin/
\`\`\`

Create a configuration file and systemd service similar to Prometheus.

## Step 9: Monitor Application Metrics

For custom applications, consider using client libraries:

- Python: prometheus_client
- Node.js: prom-client
- Go: prometheus/client_golang
- Java: micrometer-registry-prometheus

Example Python code to expose metrics:

\`\`\`python
from prometheus_client import start_http_server, Counter
import time

# Create a metric to track requests
REQUESTS = Counter('hello_worlds_total', 'Hello Worlds requested')

# Start the server
start_http_server(8000)

# Business logic
while True:
    REQUESTS.inc()
    time.sleep(1)
\`\`\`

## Conclusion

You've successfully set up a comprehensive monitoring solution for your Ubuntu server. With Prometheus collecting metrics, Node Exporter providing system data, and Grafana visualizing everything, you now have complete visibility into your server's performance and health.

This monitoring stack is highly extensible - you can add more exporters for specific services, set up advanced alerting with Alertmanager, and even monitor your custom applications using Prometheus client libraries.

Regular monitoring helps you detect and resolve issues before they impact your users, optimize resource usage, and make data-driven decisions about scaling and infrastructure improvements.

Happy monitoring!
      `
    },
    id: {
      title: "Menyiapkan Pemantauan pada Server Ubuntu",
      excerpt: "Panduan lengkap untuk menyiapkan alat pemantauan di Server Ubuntu, termasuk Prometheus, Grafana, dan Node Exporter untuk pemantauan sistem dan aplikasi yang efektif.",
      content: `
# Menyiapkan Pemantauan pada Server Ubuntu

Pemantauan yang efektif sangat penting untuk menjaga kesehatan dan kinerja server Ubuntu Anda. Panduan ini akan memandu Anda melalui penyiapan stack pemantauan komprehensif menggunakan Prometheus, Grafana, dan Node Exporter untuk memantau metrik sistem, memvisualisasikan data, dan menyiapkan peringatan.

## Prasyarat

- Server Ubuntu 20.04 LTS atau lebih baru
- Pengguna dengan hak akses sudo
- Koneksi internet
- Pengetahuan dasar perintah Linux

## Langkah 1: Perbarui Sistem Anda

Sebelum menginstal perangkat lunak baru, perbarui sistem Anda:

\`\`\`bash
sudo apt update
sudo apt upgrade -y
\`\`\`

## Langkah 2: Instal Node Exporter

Node Exporter mengumpulkan metrik perangkat keras dan OS dari server Ubuntu Anda.

1. Unduh Node Exporter versi terbaru:

\`\`\`bash
wget https://github.com/prometheus/node_exporter/releases/download/v1.6.1/node_exporter-1.6.1.linux-amd64.tar.gz
\`\`\`

2. Ekstrak arsip:

\`\`\`bash
tar xvfz node_exporter-1.6.1.linux-amd64.tar.gz
\`\`\`

3. Pindahkan binary ke lokasi standar:

\`\`\`bash
sudo mv node_exporter-1.6.1.linux-amd64/node_exporter /usr/local/bin/
\`\`\`

4. Buat pengguna sistem untuk Node Exporter:

\`\`\`bash
sudo useradd --no-create-home --shell /bin/false node_exporter
sudo chown node_exporter:node_exporter /usr/local/bin/node_exporter
\`\`\`

5. Buat file layanan systemd:

\`\`\`bash
sudo nano /etc/systemd/system/node_exporter.service
\`\`\`

Tambahkan konten berikut:

\`\`\`ini
[Unit]
Description=Node Exporter
Wants=network-online.target
After=network-online.target

[Service]
User=node_exporter
Group=node_exporter
Type=simple
ExecStart=/usr/local/bin/node_exporter

[Install]
WantedBy=multi-user.target
\`\`\`

6. Mulai dan aktifkan layanan Node Exporter:

\`\`\`bash
sudo systemctl daemon-reload
sudo systemctl start node_exporter
sudo systemctl enable node_exporter
\`\`\`

7. Verifikasi bahwa Node Exporter berjalan:

\`\`\`bash
sudo systemctl status node_exporter
\`\`\`

Node Exporter akan dapat diakses di http://your-server-ip:9100/metrics

## Langkah 3: Instal Prometheus

Prometheus adalah sistem pemantauan dan database deret waktu yang akan mengumpulkan dan menyimpan metrik.

1. Buat pengguna sistem untuk Prometheus:

\`\`\`bash
sudo useradd --no-create-home --shell /bin/false prometheus
\`\`\`

2. Buat direktori untuk Prometheus:

\`\`\`bash
sudo mkdir /etc/prometheus
sudo mkdir /var/lib/prometheus
sudo chown prometheus:prometheus /etc/prometheus
sudo chown prometheus:prometheus /var/lib/prometheus
\`\`\`

3. Unduh Prometheus:

\`\`\`bash
wget https://github.com/prometheus/prometheus/releases/download/v2.46.0/prometheus-2.46.0.linux-amd64.tar.gz
\`\`\`

4. Ekstrak arsip:

\`\`\`bash
tar xvfz prometheus-2.46.0.linux-amd64.tar.gz
\`\`\`

5. Salin binari dan atur izin:

\`\`\`bash
sudo cp prometheus-2.46.0.linux-amd64/prometheus /usr/local/bin/
sudo cp prometheus-2.46.0.linux-amd64/promtool /usr/local/bin/
sudo chown prometheus:prometheus /usr/local/bin/prometheus
sudo chown prometheus:prometheus /usr/local/bin/promtool
\`\`\`

6. Salin file konfigurasi:

\`\`\`bash
sudo cp -r prometheus-2.46.0.linux-amd64/consoles /etc/prometheus
sudo cp -r prometheus-2.46.0.linux-amd64/console_libraries /etc/prometheus
sudo chown -R prometheus:prometheus /etc/prometheus/consoles
sudo chown -R prometheus:prometheus /etc/prometheus/console_libraries
\`\`\`

7. Buat file konfigurasi Prometheus:

\`\`\`bash
sudo nano /etc/prometheus/prometheus.yml
\`\`\`

Tambahkan konten berikut:

\`\`\`yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    scrape_interval: 5s
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node_exporter'
    scrape_interval: 5s
    static_configs:
      - targets: ['localhost:9100']
\`\`\`

8. Atur kepemilikan yang benar:

\`\`\`bash
sudo chown prometheus:prometheus /etc/prometheus/prometheus.yml
\`\`\`

9. Buat file layanan systemd untuk Prometheus:

\`\`\`bash
sudo nano /etc/systemd/system/prometheus.service
\`\`\`

Tambahkan konten berikut:

\`\`\`ini
[Unit]
Description=Prometheus
Wants=network-online.target
After=network-online.target

[Service]
User=prometheus
Group=prometheus
Type=simple
ExecStart=/usr/local/bin/prometheus \
    --config.file /etc/prometheus/prometheus.yml \
    --storage.tsdb.path /var/lib/prometheus/ \
    --web.console.templates=/etc/prometheus/consoles \
    --web.console.libraries=/etc/prometheus/console_libraries

[Install]
WantedBy=multi-user.target
\`\`\`

10. Mulai dan aktifkan Prometheus:

\`\`\`bash
sudo systemctl daemon-reload
sudo systemctl start prometheus
sudo systemctl enable prometheus
\`\`\`

11. Verifikasi bahwa Prometheus berjalan:

\`\`\`bash
sudo systemctl status prometheus
\`\`\`

Prometheus akan dapat diakses di http://your-server-ip:9090

## Langkah 4: Instal Grafana

Grafana menyediakan visualisasi yang indah untuk metrik Anda.

1. Instal dependensi:

\`\`\`bash
sudo apt install -y software-properties-common
\`\`\`

2. Tambahkan kunci GPG Grafana:

\`\`\`bash
wget -q -O - https://packages.grafana.com/gpg.key | sudo apt-key add -
\`\`\`

3. Tambahkan repositori Grafana:

\`\`\`bash
sudo add-apt-repository "deb https://packages.grafana.com/oss/deb stable main"
\`\`\`

4. Perbarui dan instal Grafana:

\`\`\`bash
sudo apt update
sudo apt install -y grafana
\`\`\`

5. Mulai dan aktifkan Grafana:

\`\`\`bash
sudo systemctl start grafana-server
sudo systemctl enable grafana-server
\`\`\`

6. Verifikasi bahwa Grafana berjalan:

\`\`\`bash
sudo systemctl status grafana-server
\`\`\`

Grafana akan dapat diakses di http://your-server-ip:3000

Kredensial login default:
- Username: admin
- Password: admin

Anda akan diminta untuk mengubah kata sandi pada login pertama.

## Langkah 5: Konfigurasi Grafana

1. Masuk ke Grafana di http://your-server-ip:3000

2. Tambahkan Prometheus sebagai sumber data:
   - Klik pada "Configuration" (ikon roda gigi) di sidebar
   - Pilih "Data Sources"
   - Klik "Add data source"
   - Pilih "Prometheus"
   - Atur URL ke http://localhost:9090
   - Klik "Save & Test"

3. Impor dashboard:
   - Klik pada ikon "+" di sidebar
   - Pilih "Import"
   - Masukkan ID dashboard 1860 (Dashboard Node Exporter Full)
   - Klik "Load"
   - Pilih sumber data Prometheus Anda
   - Klik "Import"

Sekarang Anda memiliki dashboard komprehensif yang menampilkan metrik sistem!

## Langkah 6: Siapkan Peringatan Dasar

1. Buat aturan peringatan di Grafana:
   - Navigasi ke dashboard Anda
   - Klik pada judul panel
   - Pilih "Edit"
   - Buka tab "Alert"
   - Konfigurasi kondisi (misalnya, penggunaan CPU > 80% selama 5 menit)
   - Atur saluran notifikasi (email, Slack, dll.)
   - Simpan peringatan

## Langkah 7: Amankan Stack Pemantauan Anda

1. Siapkan firewall:

\`\`\`bash
sudo apt install -y ufw
sudo ufw allow ssh
sudo ufw allow 3000/tcp  # Grafana
sudo ufw enable
\`\`\`

2. Gunakan reverse proxy (Nginx) untuk keamanan tambahan:

\`\`\`bash
sudo apt install -y nginx
\`\`\`

3. Buat konfigurasi Nginx untuk Grafana:

\`\`\`bash
sudo nano /etc/nginx/sites-available/grafana
\`\`\`

Tambahkan konten berikut:

\`\`\`nginx
server {
    listen 80;
    server_name monitoring.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
\`\`\`

4. Aktifkan situs dan restart Nginx:

\`\`\`bash
sudo ln -s /etc/nginx/sites-available/grafana /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

## Langkah 8: Opsi Pemantauan Tambahan

1. **Pantau layanan tertentu** dengan menambahkan exporter:
   - MySQL Exporter untuk database MySQL/MariaDB
   - Redis Exporter untuk server Redis
   - NGINX Exporter untuk server web NGINX

2. **Siapkan Alertmanager** untuk peringatan yang lebih canggih:

\`\`\`bash
wget https://github.com/prometheus/alertmanager/releases/download/v0.25.0/alertmanager-0.25.0.linux-amd64.tar.gz
tar xvfz alertmanager-0.25.0.linux-amd64.tar.gz
sudo cp alertmanager-0.25.0.linux-amd64/alertmanager /usr/local/bin/
\`\`\`

Buat file konfigurasi dan layanan systemd serupa dengan Prometheus.

## Langkah 9: Pantau Metrik Aplikasi

Untuk aplikasi kustom, pertimbangkan untuk menggunakan library klien:

- Python: prometheus_client
- Node.js: prom-client
- Go: prometheus/client_golang
- Java: micrometer-registry-prometheus

Contoh kode Python untuk mengekspos metrik:

\`\`\`python
from prometheus_client import start_http_server, Counter
import time

# Buat metrik untuk melacak permintaan
REQUESTS = Counter('hello_worlds_total', 'Hello Worlds requested')

# Mulai server
start_http_server(8000)

# Logika bisnis
while True:
    REQUESTS.inc()
    time.sleep(1)
\`\`\`

## Kesimpulan

Anda telah berhasil menyiapkan solusi pemantauan komprehensif untuk server Ubuntu Anda. Dengan Prometheus mengumpulkan metrik, Node Exporter menyediakan data sistem, dan Grafana memvisualisasikan semuanya, Anda sekarang memiliki visibilitas lengkap ke kinerja dan kesehatan server Anda.

Stack pemantauan ini sangat dapat diperluas - Anda dapat menambahkan lebih banyak exporter untuk layanan tertentu, menyiapkan peringatan canggih dengan Alertmanager, dan bahkan memantau aplikasi kustom Anda menggunakan library klien Prometheus.

Pemantauan rutin membantu Anda mendeteksi dan menyelesaikan masalah sebelum berdampak pada pengguna Anda, mengoptimalkan penggunaan sumber daya, dan membuat keputusan berbasis data tentang peningkatan skala dan infrastruktur.

Selamat memantau!
      `
    }
  },
  author: "Developer Team",
  date: "2023-06-20",
  coverImage: "/images/blog/ubuntu-monitoring.jpg",
  tags: ["Ubuntu", "Monitoring", "DevOps", "Prometheus", "Grafana"],
  readTime: {
    en: "15 min",
    id: "15 menit"
  }
}; 