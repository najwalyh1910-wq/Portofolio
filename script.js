const form = document.getElementById('contactForm');
const year = document.getElementById('year');

year.textContent = new Date().getFullYear();

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) return;

  const tujuan = 'najwalyh1910@gmail.com';
  const subject = `Pesan Portfolio dari ${name}`;
  const body = `Halo Najwa,\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}\n\nTerima kasih.`;
  window.location.href = `mailto:${tujuan}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
