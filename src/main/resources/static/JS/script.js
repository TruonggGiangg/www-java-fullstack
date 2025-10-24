function toggleDropdown(id) {
    const group = document.getElementById(id)?.parentElement;
    if (!group) return; // bảo vệ nếu id sai

    // Đóng tất cả các menu khác
    document.querySelectorAll('.menu-group.open').forEach(g => {
        if (g !== group) g.classList.remove('open');
    });

    // Bật/tắt menu hiện tại
    group.classList.toggle('open');
}

// ✅ Đóng tất cả dropdown khi click ra ngoài sidebar
document.addEventListener('click', (e) => {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && !sidebar.contains(e.target)) {
        document.querySelectorAll('.menu-group.open').forEach(g => g.classList.remove('open'));
    }
});