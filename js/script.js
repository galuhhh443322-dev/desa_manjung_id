// Notifikasi download selesai
function showNotification(message) {
    const notif = document.createElement('div');
    notif.className = 'notif-toast';
    notif.innerText = message;
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.remove();
    }, 3000);
}

// Trigger download dengan notifikasi
function downloadFile(url, filename, fileType = 'file') {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => {
        showNotification(`✅ ${fileType} "${filename}" berhasil diunduh!`);
    }, 500);
}

// Pesan selamat datang (popup sederhana saat load)
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        showNotification('🌾 Selamat datang di Portal Resmi Desa Manjung! 🌿');
    }, 800);
});

// Efek hover tombol dan aktif menu aktif
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});