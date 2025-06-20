import type { I18nBlogPost } from '../types';

export const ansibleBestPracticesPost: I18nBlogPost = {
  id: "ansible-best-practices",
  slug: "ansible-best-practices-for-intermediate-users",
  author: "Rusman",
  date: "2024-08-15",
  coverImage: "/images/blog/ansible-best-practices.svg",
  tags: ["Ansible", "DevOps", "Automation", "Best Practices", "Infrastructure as Code"],
  readTime: {
    en: "16 min read",
    id: "16 menit membaca"
  },
  translations: {
    en: {
      title: "Ansible Best Practices for Intermediate Users",
      excerpt: "Take your Ansible skills to the next level with these best practices for code organization, performance optimization, and maintainable automation.",
      content: `
# Ansible Best Practices for Intermediate Users

After gaining experience with Ansible basics and exploring some intermediate concepts, it's time to focus on best practices that will make your Ansible code more maintainable, efficient, and scalable. This guide covers proven patterns and approaches for intermediate Ansible users looking to level up their automation game.

## Directory Structure and Organization

### Project Layout

A well-organized Ansible project makes navigation and maintenance much easier. Here's a recommended structure for medium to large projects:

\`\`\`
ansible-project/
├── ansible.cfg                 # Ansible configuration
├── inventories/                # Environment-specific inventories
│   ├── production/
│   │   ├── hosts               # Production inventory file
│   │   ├── group_vars/         # Production group variables
│   │   └── host_vars/          # Production host variables
│   └── staging/
│       ├── hosts               # Staging inventory file
│       ├── group_vars/         # Staging group variables
│       └── host_vars/          # Staging host variables
├── roles/                      # Reusable roles
│   ├── common/                 # Common configurations
│   ├── nginx/                  # Nginx role
│   └── postgresql/             # PostgreSQL role
├── playbooks/                  # Task playbooks
│   ├── site.yml                # Main playbook
│   ├── webservers.yml          # Webserver-specific tasks
│   └── databases.yml           # Database-specific tasks
├── library/                    # Custom modules
├── filter_plugins/             # Custom filter plugins
└── files/                      # Static files
\`\`\`

### Environment Separation

Keep environment-specific configurations separate to prevent accidental changes to production:

\`\`\`bash
# Running against staging
ansible-playbook -i inventories/staging playbooks/site.yml

# Running against production
ansible-playbook -i inventories/production playbooks/site.yml
\`\`\`

## Variable Management

### Variable Precedence Hierarchy

Understanding and leveraging Ansible's variable precedence is crucial for maintainable code:

1. Use role defaults for standard configurations
2. Use group_vars for environment-specific settings
3. Use host_vars only for truly host-specific settings
4. Use extra vars (command line) for one-off overrides

### Variable Naming Conventions

Adopt consistent naming conventions to avoid variable conflicts:

\`\`\`yaml
# Role-specific variables should be prefixed with the role name
nginx_port: 80
nginx_worker_processes: 4

# Global variables can use a common prefix
global_proxy_url: "http://proxy.example.com:8080"
global_timezone: "UTC"
\`\`\`

### Avoid Hardcoding

Extract configurable values into variables, even if you only use them once:

\`\`\`yaml
# Bad practice
- name: Install specific version of Redis
  apt:
    name: redis-server=5.0.7
    state: present

# Good practice
- name: Install specific version of Redis
  apt:
    name: "redis-server={{ redis_version }}"
    state: present
\`\`\`

## Role Design Patterns

### Single Responsibility Principle

Each role should do one thing and do it well. Split complex roles into smaller ones:

- Instead of a monolithic "app" role, create separate roles for app installation, configuration, and service management
- Compose these roles together in playbooks

### Parameterized Roles

Make roles flexible through parameters:

\`\`\`yaml
# roles/webserver/defaults/main.yml
webserver_port: 80
webserver_document_root: /var/www/html
webserver_enable_php: true

# Using the role with custom parameters
- name: Configure web servers
  hosts: webservers
  roles:
    - role: webserver
      vars:
        webserver_port: 8080
        webserver_enable_php: false
\`\`\`

### Role Dependencies

Use role dependencies for composition:

\`\`\`yaml
# roles/webapp/meta/main.yml
dependencies:
  - role: nginx
    vars:
      nginx_port: "{{ webapp_port | default(80) }}"
  
  - role: php
    when: webapp_enable_php | default(true)
\`\`\`

## Task Optimization

### Idempotent Tasks

Ensure all tasks are truly idempotent by using proper state parameters and conditionals:

\`\`\`yaml
# Non-idempotent task (will always report changed)
- name: Generate configuration
  shell: echo "config_value=true" > /etc/app/config.ini

# Idempotent version
- name: Generate configuration
  copy:
    content: "config_value=true"
    dest: /etc/app/config.ini
    owner: root
    group: root
    mode: '0644'
\`\`\`

### Using Handlers Effectively

Handlers are perfect for service restarts, but use them judiciously:

\`\`\`yaml
tasks:
  - name: Update Nginx configuration
    template:
      src: nginx.conf.j2
      dest: /etc/nginx/nginx.conf
    notify: Restart Nginx
  
  - name: Update site configuration
    template:
      src: site.conf.j2
      dest: /etc/nginx/sites-available/default
    notify: Reload Nginx

handlers:
  - name: Restart Nginx
    service:
      name: nginx
      state: restarted
  
  - name: Reload Nginx
    service:
      name: nginx
      state: reloaded
\`\`\`

### Task Tagging

Use tags to run specific parts of your playbooks:

\`\`\`yaml
- name: Install packages
  apt:
    name: "{{ item }}"
    state: present
  loop: "{{ required_packages }}"
  tags: [packages, setup]

- name: Configure application
  template:
    src: app.conf.j2
    dest: /etc/app/config
  tags: [config]
\`\`\`

Run only tasks with specific tags:

\`\`\`bash
ansible-playbook playbook.yml --tags "config"
\`\`\`

Skip specific tagged tasks:

\`\`\`bash
ansible-playbook playbook.yml --skip-tags "packages"
\`\`\`

## Performance Optimization

### Fact Caching

Enable fact caching to speed up playbook execution:

\`\`\`ini
# ansible.cfg
[defaults]
gathering = smart
fact_caching = jsonfile
fact_caching_connection = /tmp/ansible_fact_cache
fact_caching_timeout = 86400  # seconds (24 hours)
\`\`\`

### Parallel Execution

Increase parallelism for faster deployment:

\`\`\`ini
# ansible.cfg
[defaults]
forks = 20  # Default is 5
\`\`\`

### Pipelining

Enable SSH pipelining to reduce the number of SSH operations:

\`\`\`ini
# ansible.cfg
[ssh_connection]
pipelining = True
\`\`\`

### Mitogen

For large deployments, consider using Mitogen to dramatically improve performance:

\`\`\`ini
# ansible.cfg
[defaults]
strategy_plugins = /path/to/mitogen/ansible_mitogen/plugins/strategy
strategy = mitogen_linear
\`\`\`

## Testing and Validation

### Syntax Checking

Always check syntax before running playbooks:

\`\`\`bash
ansible-playbook --syntax-check playbook.yml
\`\`\`

### Dry Run Mode

Use check mode to see what would change without making actual changes:

\`\`\`bash
ansible-playbook --check playbook.yml
\`\`\`

### Molecule for Role Testing

Use Molecule to test your roles:

\`\`\`bash
# Install Molecule
pip install molecule docker

# Initialize a test framework for an existing role
cd roles/nginx
molecule init scenario -r nginx

# Run tests
molecule test
\`\`\`

A basic \`molecule.yml\` configuration:

\`\`\`yaml
---
dependency:
  name: galaxy
driver:
  name: docker
platforms:
  - name: instance
    image: ubuntu:20.04
    pre_build_image: true
provisioner:
  name: ansible
verifier:
  name: ansible
\`\`\`

## Security Best Practices

### Vault Integration

Use Ansible Vault consistently for all sensitive data:

\`\`\`bash
# Create encrypted files per environment
ansible-vault create inventories/production/group_vars/all/vault.yml
ansible-vault create inventories/staging/group_vars/all/vault.yml
\`\`\`

Reference encrypted variables in your playbooks:

\`\`\`yaml
# inventories/production/group_vars/all/vars.yml
db_user: app_user
db_name: app_database
db_host: db.example.com

# inventories/production/group_vars/all/vault.yml (encrypted)
vault_db_password: supersecretpassword

# In your playbook or role
- name: Configure database connection
  template:
    src: database.conf.j2
    dest: /etc/app/database.conf
  vars:
    db_password: "{{ vault_db_password }}"
\`\`\`

### Least Privilege Principle

Use become only where necessary and with specific users:

\`\`\`yaml
- name: Install system packages
  apt:
    name: nginx
    state: present
  become: yes  # Root required for package installation

- name: Deploy application files
  copy:
    src: app/
    dest: /var/www/app/
  become: yes
  become_user: www-data  # Use service account instead of root
\`\`\`

## Documentation

### Role Documentation

Document your roles thoroughly:

\`\`\`markdown
# Nginx Role

This role installs and configures Nginx web server.

## Requirements

- Ubuntu 18.04 or later
- Ansible 2.9 or later

## Role Variables

| Variable | Description | Default |
|----------|-------------|---------|
| nginx_port | Port to listen on | 80 |
| nginx_worker_processes | Number of worker processes | auto |

## Example Playbook

\`\`\`yaml
- hosts: webservers
  roles:
    - role: nginx
      vars:
        nginx_port: 8080
\`\`\`
\`\`\`

### Playbook Comments

Add comments to explain complex tasks or decisions:

\`\`\`yaml
# This task uses shell instead of the file module because we need
# to preserve the existing file attributes and ownership
- name: Update configuration value
  shell: sed -i 's/old_value/new_value/' /etc/app/config
  changed_when: false  # Idempotency handled by sed
\`\`\`

## Version Control Integration

### Meaningful Commits

Make atomic, focused commits with clear messages:

\`\`\`
feat(nginx): add HTTP/2 support
fix(postgresql): correct connection pooling configuration
docs(readme): update installation instructions
\`\`\`

### Branching Strategy

Adopt a clear branching strategy:

- \`main\` - Production-ready code
- \`develop\` - Integration branch
- Feature branches for new work
- Hotfix branches for urgent fixes

## Continuous Integration

### CI Pipeline

Set up a CI pipeline to validate changes:

1. Syntax check
2. Linting with ansible-lint
3. Role testing with Molecule
4. Integration testing against staging environment

Example GitLab CI configuration:

\`\`\`yaml
stages:
  - lint
  - test
  - deploy

lint:
  stage: lint
  script:
    - ansible-lint playbooks/*.yml roles/*

test:
  stage: test
  script:
    - cd roles/nginx && molecule test
    - cd roles/postgresql && molecule test

deploy_staging:
  stage: deploy
  script:
    - ansible-playbook -i inventories/staging playbooks/site.yml
  environment:
    name: staging
  only:
    - develop
\`\`\`

## Conclusion

Following these best practices will help you build Ansible automation that is maintainable, efficient, and scalable. As your infrastructure grows, these patterns will save you time and prevent common pitfalls.

Remember that best practices evolve over time, so stay current with the Ansible community and be ready to adapt your approach as new tools and techniques emerge.

## Further Resources

- [Ansible Documentation](https://docs.ansible.com/)
- [Ansible Galaxy](https://galaxy.ansible.com/) for community roles
- [Ansible Lint](https://github.com/ansible/ansible-lint) for code quality checks
- [Molecule](https://molecule.readthedocs.io/) for role testing
- [Mitogen for Ansible](https://mitogen.networkgenomics.com/ansible_detailed.html) for performance optimization
`
    },
    id: {
      title: "Praktik Terbaik Ansible untuk Pengguna Tingkat Menengah",
      excerpt: "Tingkatkan keterampilan Ansible Anda ke level berikutnya dengan praktik terbaik untuk organisasi kode, optimasi performa, dan otomatisasi yang mudah dipelihara.",
      content: `
# Praktik Terbaik Ansible untuk Pengguna Tingkat Menengah

Setelah mendapatkan pengalaman dengan dasar-dasar Ansible dan menjelajahi beberapa konsep menengah, saatnya fokus pada praktik terbaik yang akan membuat kode Ansible Anda lebih mudah dipelihara, efisien, dan skalabel. Panduan ini mencakup pola dan pendekatan terbukti untuk pengguna Ansible tingkat menengah yang ingin meningkatkan kemampuan otomatisasi mereka.

## Struktur Direktori dan Organisasi

### Layout Proyek

Proyek Ansible yang terorganisir dengan baik membuat navigasi dan pemeliharaan jauh lebih mudah. Berikut struktur yang direkomendasikan untuk proyek menengah hingga besar:

\`\`\`
ansible-project/
├── ansible.cfg                 # Konfigurasi Ansible
├── inventories/                # Inventaris khusus lingkungan
│   ├── production/
│   │   ├── hosts               # File inventaris produksi
│   │   ├── group_vars/         # Variabel grup produksi
│   │   └── host_vars/          # Variabel host produksi
│   └── staging/
│       ├── hosts               # File inventaris staging
│       ├── group_vars/         # Variabel grup staging
│       └── host_vars/          # Variabel host staging
├── roles/                      # Role yang dapat digunakan kembali
│   ├── common/                 # Konfigurasi umum
│   ├── nginx/                  # Role Nginx
│   └── postgresql/             # Role PostgreSQL
├── playbooks/                  # Playbook tugas
│   ├── site.yml                # Playbook utama
│   ├── webservers.yml          # Tugas khusus webserver
│   └── databases.yml           # Tugas khusus database
├── library/                    # Modul kustom
├── filter_plugins/             # Plugin filter kustom
└── files/                      # File statis
\`\`\`

### Pemisahan Lingkungan

Jaga konfigurasi khusus lingkungan terpisah untuk mencegah perubahan tidak disengaja pada produksi:

\`\`\`bash
# Menjalankan pada staging
ansible-playbook -i inventories/staging playbooks/site.yml

# Menjalankan pada produksi
ansible-playbook -i inventories/production playbooks/site.yml
\`\`\`

## Manajemen Variabel

### Hirarki Prioritas Variabel

Memahami dan memanfaatkan prioritas variabel Ansible sangat penting untuk kode yang mudah dipelihara:

1. Gunakan default role untuk konfigurasi standar
2. Gunakan group_vars untuk pengaturan khusus lingkungan
3. Gunakan host_vars hanya untuk pengaturan yang benar-benar khusus host
4. Gunakan extra vars (command line) untuk penggantian satu kali

### Konvensi Penamaan Variabel

Adopsi konvensi penamaan yang konsisten untuk menghindari konflik variabel:

\`\`\`yaml
# Variabel khusus role harus diawali dengan nama role
nginx_port: 80
nginx_worker_processes: 4

# Variabel global dapat menggunakan awalan umum
global_proxy_url: "http://proxy.example.com:8080"
global_timezone: "UTC"
\`\`\`

### Hindari Hardcoding

Ekstrak nilai yang dapat dikonfigurasi ke dalam variabel, bahkan jika Anda hanya menggunakannya sekali:

\`\`\`yaml
# Praktik buruk
- name: Install versi spesifik Redis
  apt:
    name: redis-server=5.0.7
    state: present

# Praktik baik
- name: Install versi spesifik Redis
  apt:
    name: "redis-server={{ redis_version }}"
    state: present
\`\`\`

## Pola Desain Role

### Prinsip Tanggung Jawab Tunggal

Setiap role harus melakukan satu hal dan melakukannya dengan baik. Pisahkan role kompleks menjadi yang lebih kecil:

- Alih-alih role "app" monolitik, buat role terpisah untuk instalasi aplikasi, konfigurasi, dan manajemen layanan
- Gabungkan role-role ini bersama dalam playbook

### Role Berparameter

Buat role fleksibel melalui parameter:

\`\`\`yaml
# roles/webserver/defaults/main.yml
webserver_port: 80
webserver_document_root: /var/www/html
webserver_enable_php: true

# Menggunakan role dengan parameter kustom
- name: Konfigurasi web server
  hosts: webservers
  roles:
    - role: webserver
      vars:
        webserver_port: 8080
        webserver_enable_php: false
\`\`\`

### Dependensi Role

Gunakan dependensi role untuk komposisi:

\`\`\`yaml
# roles/webapp/meta/main.yml
dependencies:
  - role: nginx
    vars:
      nginx_port: "{{ webapp_port | default(80) }}"
  
  - role: php
    when: webapp_enable_php | default(true)
\`\`\`

## Optimasi Tugas

### Tugas Idempoten

Pastikan semua tugas benar-benar idempoten dengan menggunakan parameter state dan kondisional yang tepat:

\`\`\`yaml
# Tugas non-idempoten (akan selalu melaporkan changed)
- name: Generate konfigurasi
  shell: echo "config_value=true" > /etc/app/config.ini

# Versi idempoten
- name: Generate konfigurasi
  copy:
    content: "config_value=true"
    dest: /etc/app/config.ini
    owner: root
    group: root
    mode: '0644'
\`\`\`

### Menggunakan Handler Secara Efektif

Handler sempurna untuk restart layanan, tapi gunakan dengan bijak:

\`\`\`yaml
tasks:
  - name: Update konfigurasi Nginx
    template:
      src: nginx.conf.j2
      dest: /etc/nginx/nginx.conf
    notify: Restart Nginx
  
  - name: Update konfigurasi situs
    template:
      src: site.conf.j2
      dest: /etc/nginx/sites-available/default
    notify: Reload Nginx

handlers:
  - name: Restart Nginx
    service:
      name: nginx
      state: restarted
  
  - name: Reload Nginx
    service:
      name: nginx
      state: reloaded
\`\`\`

### Penandaan Tugas

Gunakan tag untuk menjalankan bagian spesifik dari playbook Anda:

\`\`\`yaml
- name: Install paket
  apt:
    name: "{{ item }}"
    state: present
  loop: "{{ required_packages }}"
  tags: [packages, setup]

- name: Konfigurasi aplikasi
  template:
    src: app.conf.j2
    dest: /etc/app/config
  tags: [config]
\`\`\`

Jalankan hanya tugas dengan tag tertentu:

\`\`\`bash
ansible-playbook playbook.yml --tags "config"
\`\`\`

Lewati tugas dengan tag tertentu:

\`\`\`bash
ansible-playbook playbook.yml --skip-tags "packages"
\`\`\`

## Optimasi Performa

### Caching Fakta

Aktifkan caching fakta untuk mempercepat eksekusi playbook:

\`\`\`ini
# ansible.cfg
[defaults]
gathering = smart
fact_caching = jsonfile
fact_caching_connection = /tmp/ansible_fact_cache
fact_caching_timeout = 86400  # detik (24 jam)
\`\`\`

### Eksekusi Paralel

Tingkatkan paralelisme untuk deployment lebih cepat:

\`\`\`ini
# ansible.cfg
[defaults]
forks = 20  # Default adalah 5
\`\`\`

### Pipelining

Aktifkan SSH pipelining untuk mengurangi jumlah operasi SSH:

\`\`\`ini
# ansible.cfg
[ssh_connection]
pipelining = True
\`\`\`

### Mitogen

Untuk deployment besar, pertimbangkan menggunakan Mitogen untuk meningkatkan performa secara dramatis:

\`\`\`ini
# ansible.cfg
[defaults]
strategy_plugins = /path/to/mitogen/ansible_mitogen/plugins/strategy
strategy = mitogen_linear
\`\`\`

## Pengujian dan Validasi

### Pemeriksaan Sintaks

Selalu periksa sintaks sebelum menjalankan playbook:

\`\`\`bash
ansible-playbook --syntax-check playbook.yml
\`\`\`

### Mode Uji Coba

Gunakan mode check untuk melihat apa yang akan berubah tanpa membuat perubahan aktual:

\`\`\`bash
ansible-playbook --check playbook.yml
\`\`\`

### Molecule untuk Pengujian Role

Gunakan Molecule untuk menguji role Anda:

\`\`\`bash
# Install Molecule
pip install molecule docker

# Inisialisasi framework pengujian untuk role yang ada
cd roles/nginx
molecule init scenario -r nginx

# Jalankan pengujian
molecule test
\`\`\`

Konfigurasi \`molecule.yml\` dasar:

\`\`\`yaml
---
dependency:
  name: galaxy
driver:
  name: docker
platforms:
  - name: instance
    image: ubuntu:20.04
    pre_build_image: true
provisioner:
  name: ansible
verifier:
  name: ansible
\`\`\`

## Praktik Terbaik Keamanan

### Integrasi Vault

Gunakan Ansible Vault secara konsisten untuk semua data sensitif:

\`\`\`bash
# Buat file terenkripsi per lingkungan
ansible-vault create inventories/production/group_vars/all/vault.yml
ansible-vault create inventories/staging/group_vars/all/vault.yml
\`\`\`

Referensikan variabel terenkripsi dalam playbook Anda:

\`\`\`yaml
# inventories/production/group_vars/all/vars.yml
db_user: app_user
db_name: app_database
db_host: db.example.com

# inventories/production/group_vars/all/vault.yml (terenkripsi)
vault_db_password: supersecretpassword

# Dalam playbook atau role Anda
- name: Konfigurasi koneksi database
  template:
    src: database.conf.j2
    dest: /etc/app/database.conf
  vars:
    db_password: "{{ vault_db_password }}"
\`\`\`

### Prinsip Hak Akses Minimal

Gunakan become hanya jika diperlukan dan dengan pengguna spesifik:

\`\`\`yaml
- name: Install paket sistem
  apt:
    name: nginx
    state: present
  become: yes  # Root diperlukan untuk instalasi paket

- name: Deploy file aplikasi
  copy:
    src: app/
    dest: /var/www/app/
  become: yes
  become_user: www-data  # Gunakan akun layanan alih-alih root
\`\`\`

## Dokumentasi

### Dokumentasi Role

Dokumentasikan role Anda secara menyeluruh:

\`\`\`markdown
# Role Nginx

Role ini menginstal dan mengkonfigurasi web server Nginx.

## Persyaratan

- Ubuntu 18.04 atau lebih baru
- Ansible 2.9 atau lebih baru

## Variabel Role

| Variabel | Deskripsi | Default |
|----------|-----------|---------|
| nginx_port | Port untuk mendengarkan | 80 |
| nginx_worker_processes | Jumlah proses worker | auto |

## Contoh Playbook

\`\`\`yaml
- hosts: webservers
  roles:
    - role: nginx
      vars:
        nginx_port: 8080
\`\`\`
\`\`\`

### Komentar Playbook

Tambahkan komentar untuk menjelaskan tugas atau keputusan kompleks:

\`\`\`yaml
# Tugas ini menggunakan shell alih-alih modul file karena kita perlu
# mempertahankan atribut dan kepemilikan file yang ada
- name: Update nilai konfigurasi
  shell: sed -i 's/old_value/new_value/' /etc/app/config
  changed_when: false  # Idempoten ditangani oleh sed
\`\`\`

## Integrasi Kontrol Versi

### Commit yang Bermakna

Buat commit atomik dan fokus dengan pesan yang jelas:

\`\`\`
feat(nginx): menambahkan dukungan HTTP/2
fix(postgresql): memperbaiki konfigurasi connection pooling
docs(readme): memperbarui instruksi instalasi
\`\`\`

### Strategi Branching

Adopsi strategi branching yang jelas:

- \`main\` - Kode siap produksi
- \`develop\` - Branch integrasi
- Feature branch untuk pekerjaan baru
- Hotfix branch untuk perbaikan mendesak

## Integrasi Berkelanjutan

### Pipeline CI

Siapkan pipeline CI untuk memvalidasi perubahan:

1. Pemeriksaan sintaks
2. Linting dengan ansible-lint
3. Pengujian role dengan Molecule
4. Pengujian integrasi terhadap lingkungan staging

Contoh konfigurasi GitLab CI:

\`\`\`yaml
stages:
  - lint
  - test
  - deploy

lint:
  stage: lint
  script:
    - ansible-lint playbooks/*.yml roles/*

test:
  stage: test
  script:
    - cd roles/nginx && molecule test
    - cd roles/postgresql && molecule test

deploy_staging:
  stage: deploy
  script:
    - ansible-playbook -i inventories/staging playbooks/site.yml
  environment:
    name: staging
  only:
    - develop
\`\`\`

## Kesimpulan

Mengikuti praktik terbaik ini akan membantu Anda membangun otomatisasi Ansible yang mudah dipelihara, efisien, dan skalabel. Seiring pertumbuhan infrastruktur Anda, pola-pola ini akan menghemat waktu dan mencegah jebakan umum.

Ingat bahwa praktik terbaik berkembang seiring waktu, jadi tetap ikuti komunitas Ansible dan siap untuk menyesuaikan pendekatan Anda saat muncul alat dan teknik baru.

## Sumber Daya Lebih Lanjut

- [Dokumentasi Ansible](https://docs.ansible.com/)
- [Ansible Galaxy](https://galaxy.ansible.com/) untuk role komunitas
- [Ansible Lint](https://github.com/ansible/ansible-lint) untuk pemeriksaan kualitas kode
- [Molecule](https://molecule.readthedocs.io/) untuk pengujian role
- [Mitogen untuk Ansible](https://mitogen.networkgenomics.com/ansible_detailed.html) untuk optimasi performa
`
    }
  }
}; 