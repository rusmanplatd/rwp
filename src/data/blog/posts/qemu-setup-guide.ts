import type { I18nBlogPost } from '../types';

export const qemuSetupGuidePost: I18nBlogPost = {
  id: "qemu-setup-guide",
  slug: "setting-up-qemu-virtual-machines-complete-guide",
  translations: {
    en: {
      title: "Setting Up QEMU Virtual Machines: A Complete Guide",
      excerpt: "Learn how to install, configure, and use QEMU for hardware virtualization on Linux. This guide covers everything from basic setup to advanced features like networking, GPU passthrough, and performance optimization.",
      content: `
# Setting Up QEMU Virtual Machines: A Complete Guide

QEMU (Quick EMUlator) is a powerful open-source machine emulator and virtualizer that allows you to run operating systems and programs made for one machine on a different machine. When used with KVM (Kernel-based Virtual Machine), QEMU can achieve near-native performance by executing guest code directly on the host CPU.

This guide will walk you through setting up QEMU/KVM on Linux and creating your first virtual machine.

## Prerequisites

- A Linux distribution (Ubuntu, Fedora, Arch, etc.)
- A CPU with virtualization support (Intel VT-x or AMD-V)
- Sufficient RAM and disk space for your virtual machines
- Root or sudo access

## Step 1: Check for Virtualization Support

First, verify that your CPU supports hardware virtualization:

\`\`\`bash
egrep -c '(vmx|svm)' /proc/cpuinfo
\`\`\`

If the output is greater than 0, your CPU supports virtualization. You can also check if virtualization is enabled in your BIOS/UEFI with:

\`\`\`bash
kvm-ok
\`\`\`

If not installed, get it with:

\`\`\`bash
sudo apt install cpu-checker
\`\`\`

## Step 2: Install QEMU and Related Packages

### For Ubuntu/Debian:

\`\`\`bash
sudo apt update
sudo apt install qemu-kvm libvirt-daemon-system libvirt-clients bridge-utils virt-manager
\`\`\`

### For Fedora/RHEL/CentOS:

\`\`\`bash
sudo dnf install @virtualization
sudo systemctl start libvirtd
sudo systemctl enable libvirtd
\`\`\`

### For Arch Linux:

\`\`\`bash
sudo pacman -S qemu libvirt virt-manager dnsmasq ebtables
sudo systemctl start libvirtd
sudo systemctl enable libvirtd
\`\`\`

## Step 3: Add Your User to the Appropriate Groups

To manage VMs without root privileges:

\`\`\`bash
sudo usermod -aG libvirt $(whoami)
sudo usermod -aG kvm $(whoami)
\`\`\`

Log out and back in for the changes to take effect.

## Step 4: Creating Your First Virtual Machine

You can create VMs either through the command line or using virt-manager, a graphical interface.

### Using virt-manager (Graphical Method)

1. Start virt-manager:
   \`\`\`bash
   virt-manager
   \`\`\`

2. Click on the "Create a new virtual machine" button
3. Select "Local install media" and click Forward
4. Browse and select your ISO image, or specify the URL
5. Allocate RAM and CPU cores
6. Create or select a disk image
7. Configure network settings
8. Review and click Finish

### Using Command Line

1. Create a disk image:
   \`\`\`bash
   qemu-img create -f qcow2 vm-disk.qcow2 20G
   \`\`\`

2. Start a VM with an ISO:
   \`\`\`bash
   qemu-system-x86_64 \\
     -enable-kvm \\
     -m 2048 \\
     -smp 2 \\
     -boot d \\
     -cdrom ubuntu-20.04-desktop-amd64.iso \\
     -drive file=vm-disk.qcow2,format=qcow2 \\
     -display sdl
   \`\`\`

   This command:
   - Enables KVM for hardware acceleration
   - Allocates 2GB RAM
   - Assigns 2 CPU cores
   - Sets boot device to CD-ROM
   - Uses the specified ISO as CD-ROM
   - Uses the disk image we created
   - Uses SDL for display

## Step 5: Advanced QEMU Configuration

### Networking Options

QEMU offers several networking modes:

1. **User Networking (SLIRP)** - The default, easiest to use but with limited performance:
   \`\`\`bash
   -netdev user,id=net0 -device virtio-net-pci,netdev=net0
   \`\`\`

2. **Bridged Networking** - Gives VMs their own IP on your network:
   \`\`\`bash
   -netdev bridge,id=net0,br=br0 -device virtio-net-pci,netdev=net0,mac=52:54:00:12:34:56
   \`\`\`

3. **Tap Networking** - Creates a virtual network interface:
   \`\`\`bash
   -netdev tap,id=net0,ifname=tap0,script=no,downscript=no -device virtio-net-pci,netdev=net0
   \`\`\`

### GPU Passthrough

For near-native graphics performance, you can pass through a GPU to your VM:

1. Ensure IOMMU is enabled in BIOS and kernel parameters
2. Identify your GPU and its IOMMU group
3. Unbind the GPU from host drivers
4. Add to QEMU command:
   \`\`\`bash
   -device vfio-pci,host=01:00.0,multifunction=on
   \`\`\`

### Performance Optimization

1. **CPU Pinning** - Dedicate host CPU cores to the VM:
   \`\`\`bash
   -vcpu vcpupin0=0,vcpupin1=1,vcpupin2=2,vcpupin3=3
   \`\`\`

2. **Huge Pages** - Improve memory performance:
   \`\`\`bash
   -mem-path /dev/hugepages -mem-prealloc
   \`\`\`

3. **Virtio Drivers** - Use paravirtualized drivers for better performance:
   \`\`\`bash
   -drive file=vm-disk.qcow2,format=qcow2,if=virtio
   \`\`\`

## Step 6: Managing Virtual Machines

### Using virsh Command Line Tool

List all VMs:
\`\`\`bash
virsh list --all
\`\`\`

Start a VM:
\`\`\`bash
virsh start vm-name
\`\`\`

Shutdown a VM gracefully:
\`\`\`bash
virsh shutdown vm-name
\`\`\`

Force power off:
\`\`\`bash
virsh destroy vm-name
\`\`\`

Delete a VM:
\`\`\`bash
virsh undefine vm-name
virsh undefine vm-name --remove-all-storage  # Also delete storage
\`\`\`

## Step 7: Creating VM Templates and Clones

Create a template VM with common configurations, then clone it for new VMs:

\`\`\`bash
virt-clone --original template-vm --name new-vm --auto-clone
\`\`\`

## Step 8: Backup and Restore

Backup a VM:
\`\`\`bash
virsh dumpxml vm-name > vm-config.xml
cp vm-disk.qcow2 vm-disk.qcow2.backup
\`\`\`

Restore a VM:
\`\`\`bash
virsh define vm-config.xml
\`\`\`

## Step 9: Snapshots

Create a snapshot:
\`\`\`bash
virsh snapshot-create-as --domain vm-name --name "snapshot-name" --description "Snapshot description"
\`\`\`

List snapshots:
\`\`\`bash
virsh snapshot-list --domain vm-name
\`\`\`

Restore to a snapshot:
\`\`\`bash
virsh snapshot-revert --domain vm-name --snapshotname "snapshot-name"
\`\`\`

## Troubleshooting Common Issues

### Permission Denied Errors
- Check that your user is in the libvirt and kvm groups
- Verify permissions on disk images and XML files

### Performance Issues
- Ensure KVM is being used (check for -enable-kvm in the command)
- Use virtio drivers where possible
- Consider CPU pinning for critical VMs

### Network Connectivity Problems
- Check bridge configuration if using bridged networking
- Verify firewall rules aren't blocking VM traffic
- Ensure the libvirt daemon is running

## Conclusion

QEMU/KVM provides a powerful, flexible virtualization solution for Linux users. Whether you need simple VMs for testing or complex setups with GPU passthrough for gaming, QEMU can handle it. As you become more comfortable with QEMU, you can explore more advanced features like custom networking topologies, PCI passthrough for other devices, and even nested virtualization.

Remember that virtualization is resource-intensive, so ensure your host system has adequate CPU, RAM, and storage for the workloads you plan to run. With proper configuration, QEMU VMs can achieve near-native performance while providing the isolation and flexibility of virtualization.
`
    },
    id: {
      title: "Menyiapkan Mesin Virtual QEMU: Panduan Lengkap",
      excerpt: "Pelajari cara menginstal, mengkonfigurasi, dan menggunakan QEMU untuk virtualisasi perangkat keras di Linux. Panduan ini mencakup semua hal dari pengaturan dasar hingga fitur lanjutan seperti jaringan, GPU passthrough, dan optimasi kinerja.",
      content: `
# Menyiapkan Mesin Virtual QEMU: Panduan Lengkap

QEMU (Quick EMUlator) adalah emulator mesin dan virtualisasi open-source yang kuat yang memungkinkan Anda menjalankan sistem operasi dan program yang dibuat untuk satu mesin di mesin yang berbeda. Ketika digunakan dengan KVM (Kernel-based Virtual Machine), QEMU dapat mencapai kinerja mendekati native dengan mengeksekusi kode tamu langsung di CPU host.

Panduan ini akan memandu Anda melalui pengaturan QEMU/KVM di Linux dan membuat mesin virtual pertama Anda.

## Prasyarat

- Distribusi Linux (Ubuntu, Fedora, Arch, dll)
- CPU dengan dukungan virtualisasi (Intel VT-x atau AMD-V)
- RAM dan ruang disk yang cukup untuk mesin virtual Anda
- Akses root atau sudo

## Langkah 1: Periksa Dukungan Virtualisasi

Pertama, verifikasi bahwa CPU Anda mendukung virtualisasi perangkat keras:

\`\`\`bash
egrep -c '(vmx|svm)' /proc/cpuinfo
\`\`\`

Jika output lebih besar dari 0, CPU Anda mendukung virtualisasi. Anda juga dapat memeriksa apakah virtualisasi diaktifkan di BIOS/UEFI Anda dengan:

\`\`\`bash
kvm-ok
\`\`\`

Jika tidak terinstal, dapatkan dengan:

\`\`\`bash
sudo apt install cpu-checker
\`\`\`

## Langkah 2: Instal QEMU dan Paket Terkait

### Untuk Ubuntu/Debian:

\`\`\`bash
sudo apt update
sudo apt install qemu-kvm libvirt-daemon-system libvirt-clients bridge-utils virt-manager
\`\`\`

### Untuk Fedora/RHEL/CentOS:

\`\`\`bash
sudo dnf install @virtualization
sudo systemctl start libvirtd
sudo systemctl enable libvirtd
\`\`\`

### Untuk Arch Linux:

\`\`\`bash
sudo pacman -S qemu libvirt virt-manager dnsmasq ebtables
sudo systemctl start libvirtd
sudo systemctl enable libvirtd
\`\`\`

## Langkah 3: Tambahkan Pengguna Anda ke Grup yang Sesuai

Untuk mengelola VM tanpa hak istimewa root:

\`\`\`bash
sudo usermod -aG libvirt $(whoami)
sudo usermod -aG kvm $(whoami)
\`\`\`

Keluar dan masuk kembali agar perubahan diterapkan.

## Langkah 4: Membuat Mesin Virtual Pertama Anda

Anda dapat membuat VM baik melalui command line atau menggunakan virt-manager, antarmuka grafis.

### Menggunakan virt-manager (Metode Grafis)

1. Mulai virt-manager:
   \`\`\`bash
   virt-manager
   \`\`\`

2. Klik tombol "Buat mesin virtual baru"
3. Pilih "Media instalasi lokal" dan klik Lanjut
4. Telusuri dan pilih image ISO Anda, atau tentukan URL
5. Alokasikan RAM dan core CPU
6. Buat atau pilih image disk
7. Konfigurasikan pengaturan jaringan
8. Tinjau dan klik Selesai

### Menggunakan Command Line

1. Buat image disk:
   \`\`\`bash
   qemu-img create -f qcow2 vm-disk.qcow2 20G
   \`\`\`

2. Mulai VM dengan ISO:
   \`\`\`bash
   qemu-system-x86_64 \\
     -enable-kvm \\
     -m 2048 \\
     -smp 2 \\
     -boot d \\
     -cdrom ubuntu-20.04-desktop-amd64.iso \\
     -drive file=vm-disk.qcow2,format=qcow2 \\
     -display sdl
   \`\`\`

   Perintah ini:
   - Mengaktifkan KVM untuk akselerasi perangkat keras
   - Mengalokasikan RAM 2GB
   - Menetapkan 2 core CPU
   - Mengatur perangkat boot ke CD-ROM
   - Menggunakan ISO yang ditentukan sebagai CD-ROM
   - Menggunakan image disk yang kita buat
   - Menggunakan SDL untuk tampilan

## Langkah 5: Konfigurasi QEMU Lanjutan

### Opsi Jaringan

QEMU menawarkan beberapa mode jaringan:

1. **Jaringan Pengguna (SLIRP)** - Default, paling mudah digunakan tetapi dengan kinerja terbatas:
   \`\`\`bash
   -netdev user,id=net0 -device virtio-net-pci,netdev=net0
   \`\`\`

2. **Jaringan Bridge** - Memberikan VM IP mereka sendiri di jaringan Anda:
   \`\`\`bash
   -netdev bridge,id=net0,br=br0 -device virtio-net-pci,netdev=net0,mac=52:54:00:12:34:56
   \`\`\`

3. **Jaringan Tap** - Membuat antarmuka jaringan virtual:
   \`\`\`bash
   -netdev tap,id=net0,ifname=tap0,script=no,downscript=no -device virtio-net-pci,netdev=net0
   \`\`\`

### GPU Passthrough

Untuk kinerja grafis mendekati native, Anda dapat meneruskan GPU ke VM Anda:

1. Pastikan IOMMU diaktifkan di BIOS dan parameter kernel
2. Identifikasi GPU Anda dan grup IOMMU-nya
3. Lepaskan GPU dari driver host
4. Tambahkan ke perintah QEMU:
   \`\`\`bash
   -device vfio-pci,host=01:00.0,multifunction=on
   \`\`\`

### Optimasi Kinerja

1. **CPU Pinning** - Dedikasikan core CPU host ke VM:
   \`\`\`bash
   -vcpu vcpupin0=0,vcpupin1=1,vcpupin2=2,vcpupin3=3
   \`\`\`

2. **Huge Pages** - Tingkatkan kinerja memori:
   \`\`\`bash
   -mem-path /dev/hugepages -mem-prealloc
   \`\`\`

3. **Driver Virtio** - Gunakan driver paravirtualized untuk kinerja lebih baik:
   \`\`\`bash
   -drive file=vm-disk.qcow2,format=qcow2,if=virtio
   \`\`\`

## Langkah 6: Mengelola Mesin Virtual

### Menggunakan Tool Command Line virsh

Daftar semua VM:
\`\`\`bash
virsh list --all
\`\`\`

Mulai VM:
\`\`\`bash
virsh start vm-name
\`\`\`

Matikan VM dengan anggun:
\`\`\`bash
virsh shutdown vm-name
\`\`\`

Paksa mematikan:
\`\`\`bash
virsh destroy vm-name
\`\`\`

Hapus VM:
\`\`\`bash
virsh undefine vm-name
virsh undefine vm-name --remove-all-storage  # Juga hapus penyimpanan
\`\`\`

## Langkah 7: Membuat Template dan Klon VM

Buat VM template dengan konfigurasi umum, kemudian kloning untuk VM baru:

\`\`\`bash
virt-clone --original template-vm --name new-vm --auto-clone
\`\`\`

## Langkah 8: Backup dan Restore

Backup VM:
\`\`\`bash
virsh dumpxml vm-name > vm-config.xml
cp vm-disk.qcow2 vm-disk.qcow2.backup
\`\`\`

Restore VM:
\`\`\`bash
virsh define vm-config.xml
\`\`\`

## Langkah 9: Snapshot

Buat snapshot:
\`\`\`bash
virsh snapshot-create-as --domain vm-name --name "snapshot-name" --description "Deskripsi snapshot"
\`\`\`

Daftar snapshot:
\`\`\`bash
virsh snapshot-list --domain vm-name
\`\`\`

Kembalikan ke snapshot:
\`\`\`bash
virsh snapshot-revert --domain vm-name --snapshotname "snapshot-name"
\`\`\`

## Pemecahan Masalah Umum

### Error Izin Ditolak
- Periksa bahwa pengguna Anda ada dalam grup libvirt dan kvm
- Verifikasi izin pada image disk dan file XML

### Masalah Kinerja
- Pastikan KVM sedang digunakan (periksa -enable-kvm dalam perintah)
- Gunakan driver virtio jika memungkinkan
- Pertimbangkan CPU pinning untuk VM kritis

### Masalah Konektivitas Jaringan
- Periksa konfigurasi bridge jika menggunakan jaringan bridge
- Verifikasi aturan firewall tidak memblokir lalu lintas VM
- Pastikan daemon libvirt berjalan

## Kesimpulan

QEMU/KVM menyediakan solusi virtualisasi yang kuat dan fleksibel untuk pengguna Linux. Baik Anda membutuhkan VM sederhana untuk pengujian atau pengaturan kompleks dengan GPU passthrough untuk gaming, QEMU dapat menanganinya. Saat Anda semakin nyaman dengan QEMU, Anda dapat menjelajahi fitur lebih lanjut seperti topologi jaringan kustom, PCI passthrough untuk perangkat lain, dan bahkan virtualisasi bersarang.

Ingat bahwa virtualisasi membutuhkan banyak sumber daya, jadi pastikan sistem host Anda memiliki CPU, RAM, dan penyimpanan yang memadai untuk beban kerja yang Anda rencanakan untuk dijalankan. Dengan konfigurasi yang tepat, VM QEMU dapat mencapai kinerja mendekati native sambil memberikan isolasi dan fleksibilitas virtualisasi.
`
    }
  },
  author: "Developer Team",
  date: "2023-07-15T12:00:00Z",
  coverImage: "/images/projects/virtualization.jpg",
  tags: ["virtualization", "qemu", "kvm", "linux", "virtual machines"],
  readTime: {
    en: "15 min read",
    id: "15 menit membaca"
  }
}; 