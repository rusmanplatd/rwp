import type { I18nBlogPost } from '../types';

export const sshGuidePost: I18nBlogPost = {
  id: "ssh-guide",
  slug: "how-to-use-ssh-complete-guide",
  translations: {
    en: {
      title: "How to Use SSH: A Complete Guide",
      excerpt: "Learn how to use SSH for secure remote connections. This guide covers everything from basic usage to advanced features like key-based authentication, port forwarding, and SSH config files.",
      content: `
# How to Use SSH: A Complete Guide

SSH (Secure Shell) is a cryptographic network protocol that allows secure remote access to systems over an unsecured network. It's the standard method for securely accessing remote servers, transferring files, and tunneling network connections.

This guide will walk you through everything you need to know about using SSH effectively.

## Basic SSH Usage

### Connecting to a Remote Server

The basic syntax for connecting to a remote server is:

\`\`\`bash
ssh username@hostname
\`\`\`

For example:

\`\`\`bash
ssh john@192.168.1.100
\`\`\`

or

\`\`\`bash
ssh john@example.com
\`\`\`

By default, SSH connects to port 22. To specify a different port:

\`\`\`bash
ssh -p 2222 username@hostname
\`\`\`

### First-Time Connection

When connecting to a server for the first time, you'll see a fingerprint verification prompt:

\`\`\`
The authenticity of host 'hostname (IP address)' can't be established.
ECDSA key fingerprint is SHA256:abcdefg123456...
Are you sure you want to continue connecting (yes/no/[fingerprint])?
\`\`\`

Type "yes" to continue. This adds the server to your known_hosts file.

### Executing Remote Commands

You can execute commands on the remote server without starting an interactive session:

\`\`\`bash
ssh username@hostname "ls -la /var/log"
\`\`\`

## SSH Key Authentication

Using SSH keys is more secure than passwords and allows for passwordless logins.

### Generating SSH Keys

Generate a new key pair:

\`\`\`bash
ssh-keygen -t ed25519 -C "your_email@example.com"
\`\`\`

For older systems that don't support Ed25519:

\`\`\`bash
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
\`\`\`

This creates:
- Private key: ~/.ssh/id_ed25519 (keep this secure and private)
- Public key: ~/.ssh/id_ed25519.pub (can be shared)

### Copying Your Public Key to the Server

Use ssh-copy-id to copy your public key to the server:

\`\`\`bash
ssh-copy-id username@hostname
\`\`\`

Alternatively, manually add your public key to ~/.ssh/authorized_keys on the server:

\`\`\`bash
cat ~/.ssh/id_ed25519.pub | ssh username@hostname "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
\`\`\`

### Using Different Keys for Different Servers

Specify a key when connecting:

\`\`\`bash
ssh -i ~/.ssh/specific_key username@hostname
\`\`\`

## SSH Config File

The SSH config file (~/.ssh/config) allows you to define host-specific settings.

### Basic Config Example

\`\`\`
Host myserver
    HostName example.com
    User john
    Port 2222
    IdentityFile ~/.ssh/specific_key
\`\`\`

With this config, you can simply type:

\`\`\`bash
ssh myserver
\`\`\`

### Advanced Config Options

\`\`\`
Host *
    ServerAliveInterval 60
    ServerAliveCountMax 5

Host dev
    HostName dev.example.com
    User developer
    ForwardAgent yes

Host bastion
    HostName bastion.example.com
    User jumpuser
    
Host internal
    HostName 10.0.0.5
    User admin
    ProxyJump bastion
\`\`\`

## SSH Port Forwarding

SSH can create secure tunnels for forwarding network traffic.

### Local Port Forwarding

Forward a local port to a remote server:

\`\`\`bash
ssh -L local_port:destination_host:destination_port username@hostname
\`\`\`

Example: Access a remote database server through SSH:

\`\`\`bash
ssh -L 8080:localhost:80 username@hostname
\`\`\`

Now you can access the remote web server by visiting http://localhost:8080 in your browser.

### Remote Port Forwarding

Forward a remote port to your local machine:

\`\`\`bash
ssh -R remote_port:local_host:local_port username@hostname
\`\`\`

Example: Share your local web server with a remote server:

\`\`\`bash
ssh -R 8080:localhost:3000 username@hostname
\`\`\`

### Dynamic Port Forwarding (SOCKS Proxy)

Create a SOCKS proxy for browsing through the SSH connection:

\`\`\`bash
ssh -D 1080 username@hostname
\`\`\`

Then configure your browser to use SOCKS proxy localhost:1080.

## File Transfer with SSH

### SCP (Secure Copy)

Copy a local file to a remote server:

\`\`\`bash
scp /path/to/local/file username@hostname:/path/to/remote/directory
\`\`\`

Copy a remote file to your local machine:

\`\`\`bash
scp username@hostname:/path/to/remote/file /path/to/local/directory
\`\`\`

Copy an entire directory recursively:

\`\`\`bash
scp -r /path/to/local/directory username@hostname:/path/to/remote/directory
\`\`\`

### SFTP (SSH File Transfer Protocol)

Start an interactive SFTP session:

\`\`\`bash
sftp username@hostname
\`\`\`

Common SFTP commands:
- \`get filename\` - Download a file
- \`put filename\` - Upload a file
- \`ls\` - List files
- \`cd\` - Change directory
- \`mkdir\` - Create directory
- \`rm\` - Remove file
- \`exit\` - Close the connection

## SSH Agent

SSH agent holds your decrypted private keys in memory, so you don't have to type your passphrase repeatedly.

Start the SSH agent:

\`\`\`bash
eval "$(ssh-agent -s)"
\`\`\`

Add your key to the agent:

\`\`\`bash
ssh-add ~/.ssh/id_ed25519
\`\`\`

## Security Best Practices

### Disable Password Authentication

Edit /etc/ssh/sshd_config on the server:

\`\`\`
PasswordAuthentication no
ChallengeResponseAuthentication no
\`\`\`

Then restart the SSH service:

\`\`\`bash
sudo systemctl restart sshd
\`\`\`

### Change the Default Port

Edit /etc/ssh/sshd_config:

\`\`\`
Port 2222
\`\`\`

### Use SSH Keys with Passphrase

Always use a passphrase when generating SSH keys for an extra layer of security.

### Restrict SSH Access

Use AllowUsers in /etc/ssh/sshd_config:

\`\`\`
AllowUsers user1 user2
\`\`\`

### Use Fail2ban

Install and configure Fail2ban to protect against brute force attacks:

\`\`\`bash
sudo apt install fail2ban
\`\`\`

## Troubleshooting SSH Issues

### Connection Refused

- Check if the SSH service is running on the server
- Verify the correct port is being used
- Check firewall settings

### Permission Denied

- Verify username and password
- Check SSH key permissions (should be 600 for private keys)
- Ensure your public key is properly added to authorized_keys

### Slow Connection

- Enable compression: \`ssh -C username@hostname\`
- Use a faster cipher: \`ssh -c aes128-ctr username@hostname\`

### Debug Connection Issues

Use verbose mode to see detailed connection information:

\`\`\`bash
ssh -vvv username@hostname
\`\`\`

## Advanced SSH Features

### Jump Hosts

Connect through an intermediate server:

\`\`\`bash
ssh -J jumpuser@jumphost username@destination
\`\`\`

### X11 Forwarding

Forward X11 applications to display on your local machine:

\`\`\`bash
ssh -X username@hostname
\`\`\`

### Multiplexing Connections

Reuse existing connections to speed up subsequent connections:

In ~/.ssh/config:

\`\`\`
Host *
    ControlMaster auto
    ControlPath ~/.ssh/control:%h:%p:%r
    ControlPersist 1h
\`\`\`

### Custom SSH Escape Sequences

During an SSH session, you can use escape sequences by pressing Enter, then ~, followed by a command character:

- ~. - Terminate connection
- ~B - Send a BREAK to the remote system
- ~C - Open command line
- ~R - Request rekey
- ~V - Decrease verbosity
- ~v - Increase verbosity
- ~? - Display a list of escape characters

## Conclusion

SSH is an incredibly powerful tool that goes far beyond simple remote access. By mastering these techniques, you'll be able to work more efficiently and securely with remote systems.

Remember that SSH security is critical - always follow best practices, keep your private keys secure, and regularly update both your SSH client and server software to protect against vulnerabilities.
`
    },
    id: {
      title: "Cara Menggunakan SSH: Panduan Lengkap",
      excerpt: "Pelajari cara menggunakan SSH untuk koneksi jarak jauh yang aman. Panduan ini mencakup semua hal mulai dari penggunaan dasar hingga fitur lanjutan seperti autentikasi berbasis kunci, penerusan port, dan file konfigurasi SSH.",
      content: `
# Cara Menggunakan SSH: Panduan Lengkap

SSH (Secure Shell) adalah protokol jaringan kriptografis yang memungkinkan akses jarak jauh yang aman ke sistem melalui jaringan yang tidak aman. Ini adalah metode standar untuk mengakses server jarak jauh dengan aman, mentransfer file, dan membuat terowongan koneksi jaringan.

Panduan ini akan memandu Anda melalui semua yang perlu Anda ketahui tentang penggunaan SSH secara efektif.

## Penggunaan Dasar SSH

### Menghubungkan ke Server Jarak Jauh

Sintaks dasar untuk menghubungkan ke server jarak jauh adalah:

\`\`\`bash
ssh username@hostname
\`\`\`

Contoh:

\`\`\`bash
ssh john@192.168.1.100
\`\`\`

atau

\`\`\`bash
ssh john@example.com
\`\`\`

Secara default, SSH terhubung ke port 22. Untuk menentukan port yang berbeda:

\`\`\`bash
ssh -p 2222 username@hostname
\`\`\`

### Koneksi Pertama Kali

Saat menghubungkan ke server untuk pertama kalinya, Anda akan melihat prompt verifikasi sidik jari:

\`\`\`
The authenticity of host 'hostname (IP address)' can't be established.
ECDSA key fingerprint is SHA256:abcdefg123456...
Are you sure you want to continue connecting (yes/no/[fingerprint])?
\`\`\`

Ketik "yes" untuk melanjutkan. Ini menambahkan server ke file known_hosts Anda.

### Menjalankan Perintah Jarak Jauh

Anda dapat menjalankan perintah di server jarak jauh tanpa memulai sesi interaktif:

\`\`\`bash
ssh username@hostname "ls -la /var/log"
\`\`\`

## Autentikasi Kunci SSH

Menggunakan kunci SSH lebih aman daripada kata sandi dan memungkinkan login tanpa kata sandi.

### Menghasilkan Kunci SSH

Hasilkan pasangan kunci baru:

\`\`\`bash
ssh-keygen -t ed25519 -C "your_email@example.com"
\`\`\`

Untuk sistem lama yang tidak mendukung Ed25519:

\`\`\`bash
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
\`\`\`

Ini membuat:
- Kunci pribadi: ~/.ssh/id_ed25519 (jaga keamanan dan privasinya)
- Kunci publik: ~/.ssh/id_ed25519.pub (dapat dibagikan)

### Menyalin Kunci Publik Anda ke Server

Gunakan ssh-copy-id untuk menyalin kunci publik Anda ke server:

\`\`\`bash
ssh-copy-id username@hostname
\`\`\`

Atau, secara manual tambahkan kunci publik Anda ke ~/.ssh/authorized_keys di server:

\`\`\`bash
cat ~/.ssh/id_ed25519.pub | ssh username@hostname "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
\`\`\`

### Menggunakan Kunci Berbeda untuk Server Berbeda

Tentukan kunci saat menghubungkan:

\`\`\`bash
ssh -i ~/.ssh/specific_key username@hostname
\`\`\`

## File Konfigurasi SSH

File konfigurasi SSH (~/.ssh/config) memungkinkan Anda menentukan pengaturan khusus host.

### Contoh Konfigurasi Dasar

\`\`\`
Host myserver
    HostName example.com
    User john
    Port 2222
    IdentityFile ~/.ssh/specific_key
\`\`\`

Dengan konfigurasi ini, Anda cukup mengetik:

\`\`\`bash
ssh myserver
\`\`\`

### Opsi Konfigurasi Lanjutan

\`\`\`
Host *
    ServerAliveInterval 60
    ServerAliveCountMax 5

Host dev
    HostName dev.example.com
    User developer
    ForwardAgent yes

Host bastion
    HostName bastion.example.com
    User jumpuser
    
Host internal
    HostName 10.0.0.5
    User admin
    ProxyJump bastion
\`\`\`

## Penerusan Port SSH

SSH dapat membuat terowongan aman untuk meneruskan lalu lintas jaringan.

### Penerusan Port Lokal

Teruskan port lokal ke server jarak jauh:

\`\`\`bash
ssh -L local_port:destination_host:destination_port username@hostname
\`\`\`

Contoh: Akses server database jarak jauh melalui SSH:

\`\`\`bash
ssh -L 8080:localhost:80 username@hostname
\`\`\`

Sekarang Anda dapat mengakses server web jarak jauh dengan mengunjungi http://localhost:8080 di browser Anda.

### Penerusan Port Jarak Jauh

Teruskan port jarak jauh ke mesin lokal Anda:

\`\`\`bash
ssh -R remote_port:local_host:local_port username@hostname
\`\`\`

Contoh: Bagikan server web lokal Anda dengan server jarak jauh:

\`\`\`bash
ssh -R 8080:localhost:3000 username@hostname
\`\`\`

### Penerusan Port Dinamis (Proxy SOCKS)

Buat proxy SOCKS untuk menjelajah melalui koneksi SSH:

\`\`\`bash
ssh -D 1080 username@hostname
\`\`\`

Kemudian konfigurasikan browser Anda untuk menggunakan proxy SOCKS localhost:1080.

## Transfer File dengan SSH

### SCP (Secure Copy)

Salin file lokal ke server jarak jauh:

\`\`\`bash
scp /path/to/local/file username@hostname:/path/to/remote/directory
\`\`\`

Salin file jarak jauh ke mesin lokal Anda:

\`\`\`bash
scp username@hostname:/path/to/remote/file /path/to/local/directory
\`\`\`

Salin seluruh direktori secara rekursif:

\`\`\`bash
scp -r /path/to/local/directory username@hostname:/path/to/remote/directory
\`\`\`

### SFTP (SSH File Transfer Protocol)

Mulai sesi SFTP interaktif:

\`\`\`bash
sftp username@hostname
\`\`\`

Perintah SFTP umum:
- \`get filename\` - Unduh file
- \`put filename\` - Unggah file
- \`ls\` - Daftar file
- \`cd\` - Ubah direktori
- \`mkdir\` - Buat direktori
- \`rm\` - Hapus file
- \`exit\` - Tutup koneksi

## SSH Agent

SSH agent menyimpan kunci pribadi terdekripsi Anda di memori, sehingga Anda tidak perlu mengetikkan passphrase berulang kali.

Mulai SSH agent:

\`\`\`bash
eval "$(ssh-agent -s)"
\`\`\`

Tambahkan kunci Anda ke agent:

\`\`\`bash
ssh-add ~/.ssh/id_ed25519
\`\`\`

## Praktik Keamanan Terbaik

### Nonaktifkan Autentikasi Kata Sandi

Edit /etc/ssh/sshd_config di server:

\`\`\`
PasswordAuthentication no
ChallengeResponseAuthentication no
\`\`\`

Kemudian restart layanan SSH:

\`\`\`bash
sudo systemctl restart sshd
\`\`\`

### Ubah Port Default

Edit /etc/ssh/sshd_config:

\`\`\`
Port 2222
\`\`\`

### Gunakan Kunci SSH dengan Passphrase

Selalu gunakan passphrase saat menghasilkan kunci SSH untuk lapisan keamanan tambahan.

### Batasi Akses SSH

Gunakan AllowUsers di /etc/ssh/sshd_config:

\`\`\`
AllowUsers user1 user2
\`\`\`

### Gunakan Fail2ban

Instal dan konfigurasikan Fail2ban untuk melindungi dari serangan brute force:

\`\`\`bash
sudo apt install fail2ban
\`\`\`

## Pemecahan Masalah SSH

### Connection Refused

- Periksa apakah layanan SSH berjalan di server
- Verifikasi port yang benar digunakan
- Periksa pengaturan firewall

### Permission Denied

- Verifikasi nama pengguna dan kata sandi
- Periksa izin kunci SSH (seharusnya 600 untuk kunci pribadi)
- Pastikan kunci publik Anda ditambahkan dengan benar ke authorized_keys

### Koneksi Lambat

- Aktifkan kompresi: \`ssh -C username@hostname\`
- Gunakan cipher yang lebih cepat: \`ssh -c aes128-ctr username@hostname\`

### Debug Masalah Koneksi

Gunakan mode verbose untuk melihat informasi koneksi terperinci:

\`\`\`bash
ssh -vvv username@hostname
\`\`\`

## Fitur SSH Lanjutan

### Jump Hosts

Hubungkan melalui server perantara:

\`\`\`bash
ssh -J jumpuser@jumphost username@destination
\`\`\`

### X11 Forwarding

Teruskan aplikasi X11 untuk ditampilkan di mesin lokal Anda:

\`\`\`bash
ssh -X username@hostname
\`\`\`

### Multiplexing Koneksi

Gunakan kembali koneksi yang ada untuk mempercepat koneksi berikutnya:

Di ~/.ssh/config:

\`\`\`
Host *
    ControlMaster auto
    ControlPath ~/.ssh/control:%h:%p:%r
    ControlPersist 1h
\`\`\`

### Urutan Escape SSH Kustom

Selama sesi SSH, Anda dapat menggunakan urutan escape dengan menekan Enter, lalu ~, diikuti dengan karakter perintah:

- ~. - Akhiri koneksi
- ~B - Kirim BREAK ke sistem jarak jauh
- ~C - Buka baris perintah
- ~R - Minta rekey
- ~V - Kurangi verbositas
- ~v - Tingkatkan verbositas
- ~? - Tampilkan daftar karakter escape

## Kesimpulan

SSH adalah alat yang sangat kuat yang jauh melampaui akses jarak jauh sederhana. Dengan menguasai teknik-teknik ini, Anda akan dapat bekerja lebih efisien dan aman dengan sistem jarak jauh.

Ingat bahwa keamanan SSH sangat penting - selalu ikuti praktik terbaik, jaga keamanan kunci pribadi Anda, dan perbarui secara teratur baik klien SSH maupun perangkat lunak server untuk melindungi dari kerentanan.
`
    }
  },
  author: "Rusman",
  date: "2023-08-15T12:00:00Z",
  coverImage: "/images/blog/ssh-cover.jpg",
  tags: ["ssh", "security", "linux", "networking", "devops"],
  readTime: {
    en: "15 min read",
    id: "15 menit baca"
  }
}; 