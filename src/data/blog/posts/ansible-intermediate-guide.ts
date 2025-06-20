import type { I18nBlogPost } from '../types';

export const ansibleIntermediateGuidePost: I18nBlogPost = {
  id: "ansible-intermediate-guide",
  slug: "ansible-intermediate-guide-advanced-automation-techniques",
  author: "Rusman",
  date: "2023-12-15",
  coverImage: "/images/blog/ansible-intermediate.svg",
  tags: ["Ansible", "DevOps", "Automation", "Configuration Management", "Infrastructure as Code"],
  readTime: {
    en: "18 min read",
    id: "18 menit membaca"
  },
  translations: {
    en: {
      title: "Ansible Intermediate: Advanced Automation Techniques",
      excerpt: "Take your Ansible skills to the next level with advanced patterns, dynamic inventories, and complex playbook strategies.",
      content: `
# Ansible Intermediate: Advanced Automation Techniques

After mastering the basics of Ansible, it's time to explore more advanced techniques that will make your automation more powerful, flexible, and maintainable. This guide covers intermediate concepts that will help you tackle more complex infrastructure challenges.

## Dynamic Inventories

Static inventory files work well for small environments, but as your infrastructure grows, maintaining these files becomes challenging. Dynamic inventories allow Ansible to pull host information from external sources like cloud providers, CMDB systems, or custom scripts.

### Using Dynamic Inventory Scripts

Ansible supports dynamic inventories through executable scripts that output JSON in a specific format:

\`\`\`bash
#!/bin/bash
cat << 'EOF'
{
  "webservers": {
    "hosts": ["web1.example.com", "web2.example.com"],
    "vars": {
      "http_port": 80
    }
  },
  "databases": {
    "hosts": ["db1.example.com", "db2.example.com"],
    "vars": {
      "postgresql_version": "13"
    }
  },
  "_meta": {
    "hostvars": {
      "web1.example.com": {
        "ansible_host": "192.168.1.101"
      },
      "web2.example.com": {
        "ansible_host": "192.168.1.102"
      }
    }
  }
}
EOF
\`\`\`

Save this as \`inventory.py\`, make it executable with \`chmod +x inventory.py\`, and use it with:

\`\`\`bash
ansible-playbook -i inventory.py playbook.yml
\`\`\`

### Cloud Provider Inventories

Ansible provides inventory plugins for major cloud providers:

\`\`\`yaml
# aws_ec2.yml
plugin: aws_ec2
regions:
  - us-east-1
  - us-west-1
filters:
  tag:Environment: production
keyed_groups:
  - key: tags.Role
    prefix: role
\`\`\`

Use it with:

\`\`\`bash
ansible-playbook -i aws_ec2.yml playbook.yml
\`\`\`

## Variable Precedence

Understanding Ansible's variable precedence is crucial for intermediate users. From lowest to highest precedence:

1. Role defaults (in \`role/defaults/main.yml\`)
2. Inventory variables (from inventory file or script)
3. Inventory group_vars
4. Inventory host_vars
5. Playbook group_vars
6. Playbook host_vars
7. Host facts
8. Play variables (defined in the play)
9. Task variables (only for the task)
10. Block variables (only for tasks in the block)
11. Role and include variables
12. Command-line variables (-e or --extra-vars)

## Advanced Loops and Conditionals

### Loop Control

Control loop behavior with the \`loop_control\` keyword:

\`\`\`yaml
- name: Create multiple users with custom loop variable
  user:
    name: "{{ item.username }}"
    groups: "{{ item.groups }}"
    state: present
  loop:
    - { username: 'john', groups: 'admin,dev' }
    - { username: 'jane', groups: 'dev' }
  loop_control:
    loop_var: item        # Custom loop variable name
    label: "{{ item.username }}"  # Custom label in output
    pause: 1              # Pause between iterations
\`\`\`

### Complex Conditionals

Combine multiple conditions using logical operators:

\`\`\`yaml
- name: Install packages based on complex conditions
  apt:
    name: "{{ item }}"
    state: present
  loop:
    - nginx
    - postgresql
  when: >
    (ansible_distribution == 'Ubuntu' and ansible_distribution_version is version('20.04', '>=')) or
    (ansible_distribution == 'Debian' and ansible_distribution_version is version('10', '>=')) and
    inventory_hostname in groups['webservers']
\`\`\`

## Error Handling

### Ignoring Errors

Sometimes you want playbooks to continue even if a task fails:

\`\`\`yaml
- name: Try to stop service that might not exist
  service:
    name: legacy-service
    state: stopped
  ignore_errors: yes
\`\`\`

### Failed When

Define custom failure conditions:

\`\`\`yaml
- name: Check disk space
  shell: df -h / | grep -v Filesystem | awk '{print $5}' | sed 's/%//'
  register: disk_space
  failed_when: disk_space.stdout|int > 90
\`\`\`

### Block Error Handling

Use blocks for try/catch/finally style error handling:

\`\`\`yaml
- block:
    - name: Update apt cache
      apt:
        update_cache: yes
    
    - name: Install application
      apt:
        name: myapp
        state: present
  rescue:
    - name: Install from fallback repository
      apt:
        name: myapp
        state: present
        default_release: oldstable
  always:
    - name: Clean up temporary files
      file:
        path: /tmp/myapp-installer
        state: absent
\`\`\`

## Task Delegation and Local Actions

### Delegate Tasks

Run tasks on a different host than the inventory target:

\`\`\`yaml
- name: Add host to load balancer
  shell: add_to_lb.sh {{ inventory_hostname }}
  delegate_to: loadbalancer.example.com
\`\`\`

### Local Actions

Run tasks on the Ansible controller:

\`\`\`yaml
- name: Create local backup of remote database
  local_action:
    module: shell
    cmd: pg_dump -h {{ inventory_hostname }} -U {{ db_user }} {{ db_name }} > /backups/{{ inventory_hostname }}-{{ ansible_date_time.date }}.sql
  environment:
    PGPASSWORD: "{{ db_password }}"
\`\`\`

## Asynchronous Actions and Polling

For long-running tasks, use asynchronous execution:

\`\`\`yaml
- name: Update system packages
  apt:
    upgrade: dist
    update_cache: yes
  async: 3600  # Maximum runtime in seconds
  poll: 10     # Check every 10 seconds
  
- name: Run a background task
  shell: /opt/long_running_script.sh
  async: 3600
  poll: 0      # Start and forget (no polling)
  register: async_result
  
- name: Check on background task later
  async_status:
    jid: "{{ async_result.ansible_job_id }}"
  register: job_result
  until: job_result.finished
  retries: 30
  delay: 60
\`\`\`

## Jinja2 Advanced Templates

### Filters

Ansible provides powerful Jinja2 filters for transforming data:

\`\`\`yaml
- name: Set complex variables
  set_fact:
    users_by_group: "{{ users | groupby('primary_group') }}"
    admin_users: "{{ users | selectattr('is_admin', 'equalto', true) | list }}"
    user_count: "{{ users | length }}"
    uppercase_names: "{{ users | map(attribute='name') | map('upper') | list }}"
    first_user_name: "{{ users | map(attribute='name') | first }}"
    unique_groups: "{{ users | map(attribute='groups') | flatten | unique | list }}"
\`\`\`

### Custom Filters

Create custom filters in your Ansible project:

1. Create a \`filter_plugins\` directory in your project
2. Create a Python file with your custom filters:

\`\`\`python
# filter_plugins/custom_filters.py
def to_json_pretty(data):
    import json
    return json.dumps(data, indent=2, sort_keys=True)

def hostname_from_fqdn(fqdn):
    return fqdn.split('.')[0]

class FilterModule(object):
    def filters(self):
        return {
            'to_json_pretty': to_json_pretty,
            'hostname_from_fqdn': hostname_from_fqdn
        }
\`\`\`

Use them in your templates:

\`\`\`yaml
- name: Generate config file
  template:
    src: config.j2
    dest: /etc/app/config.json
  vars:
    pretty_config: "{{ app_config | to_json_pretty }}"
    short_hostname: "{{ inventory_hostname | hostname_from_fqdn }}"
\`\`\`

## Ansible Vault for Secrets Management

### Encrypting Files

Encrypt entire files:

\`\`\`bash
# Create an encrypted file
ansible-vault create secrets.yml

# Edit an encrypted file
ansible-vault edit secrets.yml

# Encrypt an existing file
ansible-vault encrypt secrets.yml

# Decrypt a file
ansible-vault decrypt secrets.yml
\`\`\`

### Encrypting Strings

Encrypt individual values:

\`\`\`bash
ansible-vault encrypt_string --name 'db_password' 'supersecret'
\`\`\`

This outputs:

\`\`\`yaml
db_password: !vault |
          $ANSIBLE_VAULT;1.1;AES256
          66386439653236336462626566653063336164663966303231363934653561363964363833313662
          6431626536303530376336343832656537303632313433360a626438346336353331386135323734
          62656361653630373231613662633962316233633936396165386439616533353965373339616234
          3430613539666330390a313736323265656432366236633330313963326365653937323833366536
          6264
\`\`\`

### Using Encrypted Content

Use encrypted content in playbooks:

\`\`\`yaml
- name: Configure database
  mysql_db:
    name: myapp
    login_user: admin
    login_password: "{{ db_password }}"
\`\`\`

Run with:

\`\`\`bash
# Prompt for password
ansible-playbook --ask-vault-pass playbook.yml

# Use password file
ansible-playbook --vault-password-file=vault_pass.txt playbook.yml

# Use multiple vault passwords
ansible-playbook --vault-id dev@dev_vault_pass.txt --vault-id prod@prod_vault_pass.txt playbook.yml
\`\`\`

## Tags for Selective Execution

Tags allow you to run only specific parts of a playbook:

\`\`\`yaml
- name: Install packages
  apt:
    name: "{{ item }}"
    state: present
  loop:
    - nginx
    - postgresql
  tags: packages
  
- name: Configure services
  template:
    src: "{{ item.src }}"
    dest: "{{ item.dest }}"
  loop:
    - { src: 'nginx.conf.j2', dest: '/etc/nginx/nginx.conf', tag: 'nginx' }
    - { src: 'pg_hba.conf.j2', dest: '/etc/postgresql/13/main/pg_hba.conf', tag: 'postgres' }
  tags:
    - configuration
    - "{{ item.tag }}"
\`\`\`

Run specific tags:

\`\`\`bash
# Run only tasks tagged with 'packages'
ansible-playbook playbook.yml --tags packages

# Run tasks tagged with 'nginx' or 'configuration'
ansible-playbook playbook.yml --tags "nginx,configuration"

# Skip tasks with certain tags
ansible-playbook playbook.yml --skip-tags postgres
\`\`\`

## Callback Plugins

Customize Ansible's output with callback plugins:

\`\`\`yaml
# ansible.cfg
[defaults]
stdout_callback = yaml
callback_whitelist = timer, profile_tasks, community.general.say
\`\`\`

Popular callback plugins:
- \`profile_tasks\`: Shows timing for each task
- \`yaml\`: Shows output in YAML format
- \`json\`: Shows output in JSON format
- \`junit\`: Generates JUnit XML reports
- \`slack\`: Sends notifications to Slack

## Conclusion

These intermediate Ansible techniques will help you build more sophisticated automation workflows. As you become more comfortable with these concepts, you'll be able to tackle increasingly complex infrastructure challenges with elegance and efficiency.

Remember that good automation is not just about technical implementation but also about design patterns and practices. Focus on creating reusable, maintainable code that follows the DRY (Don't Repeat Yourself) principle, and your Ansible codebase will continue to serve you well as it grows.

In the next guide, we'll explore advanced Ansible topics like custom modules, dynamic inventories, and enterprise-scale automation strategies.
`,
    },
    id: {
      title: "Ansible Tingkat Menengah: Teknik Otomatisasi Lanjutan",
      excerpt: "Tingkatkan keterampilan Ansible Anda ke level berikutnya dengan pola lanjutan, inventaris dinamis, dan strategi playbook kompleks.",
      content: `
# Ansible Tingkat Menengah: Teknik Otomatisasi Lanjutan

Setelah menguasai dasar-dasar Ansible, saatnya mengeksplorasi teknik yang lebih canggih yang akan membuat otomatisasi Anda lebih kuat, fleksibel, dan mudah dikelola. Panduan ini mencakup konsep menengah yang akan membantu Anda mengatasi tantangan infrastruktur yang lebih kompleks.

## Inventaris Dinamis

File inventaris statis bekerja dengan baik untuk lingkungan kecil, tetapi seiring pertumbuhan infrastruktur Anda, memelihara file-file ini menjadi tantangan. Inventaris dinamis memungkinkan Ansible untuk mengambil informasi host dari sumber eksternal seperti penyedia cloud, sistem CMDB, atau skrip kustom.

### Menggunakan Skrip Inventaris Dinamis

Ansible mendukung inventaris dinamis melalui skrip yang dapat dieksekusi yang menghasilkan JSON dalam format tertentu:

\`\`\`bash
#!/bin/bash
cat << 'EOF'
{
  "webservers": {
    "hosts": ["web1.example.com", "web2.example.com"],
    "vars": {
      "http_port": 80
    }
  },
  "databases": {
    "hosts": ["db1.example.com", "db2.example.com"],
    "vars": {
      "postgresql_version": "13"
    }
  },
  "_meta": {
    "hostvars": {
      "web1.example.com": {
        "ansible_host": "192.168.1.101"
      },
      "web2.example.com": {
        "ansible_host": "192.168.1.102"
      }
    }
  }
}
EOF
\`\`\`

Simpan sebagai \`inventory.py\`, jadikan dapat dieksekusi dengan \`chmod +x inventory.py\`, dan gunakan dengan:

\`\`\`bash
ansible-playbook -i inventory.py playbook.yml
\`\`\`

### Inventaris Penyedia Cloud

Ansible menyediakan plugin inventaris untuk penyedia cloud utama:

\`\`\`yaml
# aws_ec2.yml
plugin: aws_ec2
regions:
  - us-east-1
  - us-west-1
filters:
  tag:Environment: production
keyed_groups:
  - key: tags.Role
    prefix: role
\`\`\`

Gunakan dengan:

\`\`\`bash
ansible-playbook -i aws_ec2.yml playbook.yml
\`\`\`

## Prioritas Variabel

Memahami prioritas variabel Ansible sangat penting bagi pengguna tingkat menengah. Dari prioritas terendah hingga tertinggi:

1. Default role (dalam \`role/defaults/main.yml\`)
2. Variabel inventaris (dari file atau skrip inventaris)
3. Inventaris group_vars
4. Inventaris host_vars
5. Playbook group_vars
6. Playbook host_vars
7. Fakta host
8. Variabel play (didefinisikan dalam play)
9. Variabel task (hanya untuk task tersebut)
10. Variabel block (hanya untuk task dalam block)
11. Variabel role dan include
12. Variabel command-line (-e atau --extra-vars)

## Loop dan Kondisional Lanjutan

### Kontrol Loop

Kontrol perilaku loop dengan kata kunci \`loop_control\`:

\`\`\`yaml
- name: Membuat beberapa pengguna dengan variabel loop kustom
  user:
    name: "{{ item.username }}"
    groups: "{{ item.groups }}"
    state: present
  loop:
    - { username: 'john', groups: 'admin,dev' }
    - { username: 'jane', groups: 'dev' }
  loop_control:
    loop_var: item        # Nama variabel loop kustom
    label: "{{ item.username }}"  # Label kustom dalam output
    pause: 1              # Jeda antara iterasi
\`\`\`

### Kondisional Kompleks

Gabungkan beberapa kondisi menggunakan operator logika:

\`\`\`yaml
- name: Instal paket berdasarkan kondisi kompleks
  apt:
    name: "{{ item }}"
    state: present
  loop:
    - nginx
    - postgresql
  when: >
    (ansible_distribution == 'Ubuntu' and ansible_distribution_version is version('20.04', '>=')) or
    (ansible_distribution == 'Debian' and ansible_distribution_version is version('10', '>=')) and
    inventory_hostname in groups['webservers']
\`\`\`

## Penanganan Kesalahan

### Mengabaikan Kesalahan

Terkadang Anda ingin playbook tetap berjalan meskipun ada task yang gagal:

\`\`\`yaml
- name: Coba menghentikan layanan yang mungkin tidak ada
  service:
    name: legacy-service
    state: stopped
  ignore_errors: yes
\`\`\`

### Failed When

Tentukan kondisi kegagalan kustom:

\`\`\`yaml
- name: Periksa ruang disk
  shell: df -h / | grep -v Filesystem | awk '{print $5}' | sed 's/%//'
  register: disk_space
  failed_when: disk_space.stdout|int > 90
\`\`\`

### Penanganan Kesalahan Block

Gunakan block untuk gaya penanganan kesalahan try/catch/finally:

\`\`\`yaml
- block:
    - name: Perbarui cache apt
      apt:
        update_cache: yes
    
    - name: Instal aplikasi
      apt:
        name: myapp
        state: present
  rescue:
    - name: Instal dari repositori cadangan
      apt:
        name: myapp
        state: present
        default_release: oldstable
  always:
    - name: Bersihkan file sementara
      file:
        path: /tmp/myapp-installer
        state: absent
\`\`\`

## Delegasi Task dan Aksi Lokal

### Delegasi Task

Jalankan task di host yang berbeda dari target inventaris:

\`\`\`yaml
- name: Tambahkan host ke load balancer
  shell: add_to_lb.sh {{ inventory_hostname }}
  delegate_to: loadbalancer.example.com
\`\`\`

### Aksi Lokal

Jalankan task di controller Ansible:

\`\`\`yaml
- name: Buat backup lokal dari database jarak jauh
  local_action:
    module: shell
    cmd: pg_dump -h {{ inventory_hostname }} -U {{ db_user }} {{ db_name }} > /backups/{{ inventory_hostname }}-{{ ansible_date_time.date }}.sql
  environment:
    PGPASSWORD: "{{ db_password }}"
\`\`\`

## Aksi Asinkron dan Polling

Untuk task yang berjalan lama, gunakan eksekusi asinkron:

\`\`\`yaml
- name: Perbarui paket sistem
  apt:
    upgrade: dist
    update_cache: yes
  async: 3600  # Waktu maksimum dalam detik
  poll: 10     # Periksa setiap 10 detik
  
- name: Jalankan task di latar belakang
  shell: /opt/long_running_script.sh
  async: 3600
  poll: 0      # Mulai dan lupakan (tanpa polling)
  register: async_result
  
- name: Periksa task latar belakang nanti
  async_status:
    jid: "{{ async_result.ansible_job_id }}"
  register: job_result
  until: job_result.finished
  retries: 30
  delay: 60
\`\`\`

## Template Jinja2 Lanjutan

### Filter

Ansible menyediakan filter Jinja2 yang kuat untuk mentransformasi data:

\`\`\`yaml
- name: Tetapkan variabel kompleks
  set_fact:
    users_by_group: "{{ users | groupby('primary_group') }}"
    admin_users: "{{ users | selectattr('is_admin', 'equalto', true) | list }}"
    user_count: "{{ users | length }}"
    uppercase_names: "{{ users | map(attribute='name') | map('upper') | list }}"
    first_user_name: "{{ users | map(attribute='name') | first }}"
    unique_groups: "{{ users | map(attribute='groups') | flatten | unique | list }}"
\`\`\`

### Filter Kustom

Buat filter kustom dalam proyek Ansible Anda:

1. Buat direktori \`filter_plugins\` di proyek Anda
2. Buat file Python dengan filter kustom Anda:

\`\`\`python
# filter_plugins/custom_filters.py
def to_json_pretty(data):
    import json
    return json.dumps(data, indent=2, sort_keys=True)

def hostname_from_fqdn(fqdn):
    return fqdn.split('.')[0]

class FilterModule(object):
    def filters(self):
        return {
            'to_json_pretty': to_json_pretty,
            'hostname_from_fqdn': hostname_from_fqdn
        }
\`\`\`

Gunakan dalam template Anda:

\`\`\`yaml
- name: Hasilkan file konfigurasi
  template:
    src: config.j2
    dest: /etc/app/config.json
  vars:
    pretty_config: "{{ app_config | to_json_pretty }}"
    short_hostname: "{{ inventory_hostname | hostname_from_fqdn }}"
\`\`\`

## Ansible Vault untuk Manajemen Rahasia

### Mengenkripsi File

Enkripsi seluruh file:

\`\`\`bash
# Buat file terenkripsi
ansible-vault create secrets.yml

# Edit file terenkripsi
ansible-vault edit secrets.yml

# Enkripsi file yang sudah ada
ansible-vault encrypt secrets.yml

# Dekripsi file
ansible-vault decrypt secrets.yml
\`\`\`

### Mengenkripsi String

Enkripsi nilai individual:

\`\`\`bash
ansible-vault encrypt_string --name 'db_password' 'supersecret'
\`\`\`

Ini menghasilkan:

\`\`\`yaml
db_password: !vault |
          $ANSIBLE_VAULT;1.1;AES256
          66386439653236336462626566653063336164663966303231363934653561363964363833313662
          6431626536303530376336343832656537303632313433360a626438346336353331386135323734
          62656361653630373231613662633962316233633936396165386439616533353965373339616234
          3430613539666330390a313736323265656432366236633330313963326365653937323833366536
          6264
\`\`\`

### Menggunakan Konten Terenkripsi

Gunakan konten terenkripsi dalam playbook:

\`\`\`yaml
- name: Konfigurasi database
  mysql_db:
    name: myapp
    login_user: admin
    login_password: "{{ db_password }}"
\`\`\`

Jalankan dengan:

\`\`\`bash
# Minta kata sandi
ansible-playbook --ask-vault-pass playbook.yml

# Gunakan file kata sandi
ansible-playbook --vault-password-file=vault_pass.txt playbook.yml

# Gunakan beberapa kata sandi vault
ansible-playbook --vault-id dev@dev_vault_pass.txt --vault-id prod@prod_vault_pass.txt playbook.yml
\`\`\`

## Tag untuk Eksekusi Selektif

Tag memungkinkan Anda menjalankan hanya bagian tertentu dari playbook:

\`\`\`yaml
- name: Instal paket
  apt:
    name: "{{ item }}"
    state: present
  loop:
    - nginx
    - postgresql
  tags: packages
  
- name: Konfigurasi layanan
  template:
    src: "{{ item.src }}"
    dest: "{{ item.dest }}"
  loop:
    - { src: 'nginx.conf.j2', dest: '/etc/nginx/nginx.conf', tag: 'nginx' }
    - { src: 'pg_hba.conf.j2', dest: '/etc/postgresql/13/main/pg_hba.conf', tag: 'postgres' }
  tags:
    - configuration
    - "{{ item.tag }}"
\`\`\`

Jalankan tag tertentu:

\`\`\`bash
# Jalankan hanya task dengan tag 'packages'
ansible-playbook playbook.yml --tags packages

# Jalankan task dengan tag 'nginx' atau 'configuration'
ansible-playbook playbook.yml --tags "nginx,configuration"

# Lewati task dengan tag tertentu
ansible-playbook playbook.yml --skip-tags postgres
\`\`\`

## Plugin Callback

Sesuaikan output Ansible dengan plugin callback:

\`\`\`yaml
# ansible.cfg
[defaults]
stdout_callback = yaml
callback_whitelist = timer, profile_tasks, community.general.say
\`\`\`

Plugin callback populer:
- \`profile_tasks\`: Menampilkan waktu untuk setiap task
- \`yaml\`: Menampilkan output dalam format YAML
- \`json\`: Menampilkan output dalam format JSON
- \`junit\`: Menghasilkan laporan XML JUnit
- \`slack\`: Mengirim notifikasi ke Slack

## Kesimpulan

Teknik Ansible tingkat menengah ini akan membantu Anda membangun alur kerja otomatisasi yang lebih canggih. Seiring dengan kenyamanan Anda dengan konsep-konsep ini, Anda akan dapat mengatasi tantangan infrastruktur yang semakin kompleks dengan elegan dan efisien.

Ingat bahwa otomatisasi yang baik bukan hanya tentang implementasi teknis tetapi juga tentang pola dan praktik desain. Fokus pada pembuatan kode yang dapat digunakan kembali dan mudah dipelihara yang mengikuti prinsip DRY (Don't Repeat Yourself), dan basis kode Ansible Anda akan terus melayani Anda dengan baik seiring pertumbuhannya.

Dalam panduan berikutnya, kita akan mengeksplorasi topik Ansible lanjutan seperti modul kustom, inventaris dinamis, dan strategi otomatisasi skala perusahaan.
`,
    }
  }
}; 