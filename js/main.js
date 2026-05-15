// инициализация AOS
AOS.init({ duration: 800, once: true, offset: 80 });

// переключение страниц (вкладки)
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    const activeLink = Array.from(document.querySelectorAll('.nav-link')).find(a => a.getAttribute('data-page') === pageId);
    if (activeLink) activeLink.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// тост-уведомления
function showToast(msg) {
    const toast = document.getElementById('toastMsg');
    toast.innerText = msg;
    toast.style.transform = 'translateY(0)';
    setTimeout(() => { toast.style.transform = 'translateY(150px)'; }, 2800);
}

const form = document.getElementById('inviteForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('invName').value.trim();
        const email = document.getElementById('invEmail').value.trim();
        if (name && email) {
            showToast(`Спасибо, ${name}! Инвайт отправлен на ${email}`);
            form.reset();
        } else showToast('Заполните все поля');
    });
}

window.subscribeNews = function() {
    const email = document.getElementById('subscribeEmail')?.value;
    if (email && email.includes('@')) {
        showToast('Подписка оформлена ✅');
        document.getElementById('subscribeEmail').value = '';
    } else showToast('Введите корректный email');
};

window.showPage = showPage;
window.showToast = showToast;
window.subscribeNews = subscribeNews;

document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
    document.querySelectorAll('[data-page]').forEach(el => {
        el.addEventListener('click', (e) => { e.preventDefault(); showPage(el.getAttribute('data-page')); });
    });
});