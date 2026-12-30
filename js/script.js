// Try common photo extensions, then display the bundled illustration.
document.querySelectorAll('[data-photo]').forEach(img => {
 const base = img.dataset.photo;
 const variants = [base, base.replace(' ', ''), base.replace(' ', '_'), base.replace(' ', '-')];
 const paths = variants.flatMap(n => ['jpg','jpeg','png','webp','JPG','PNG'].map(ext => 'images/' + n + '.' + ext));
 paths.push('images/' + img.dataset.fallback);
 let index = 0;
 img.onerror = () => {
  if (index < paths.length) img.src = paths[index++];
  else img.onerror = null;
 };
 if (img.complete && img.naturalWidth === 0) img.onerror();
});
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
 const open = document.querySelector('nav').classList.toggle('open');
 menu.setAttribute('aria-expanded', String(open));
});
const loggedIn = sessionStorage.getItem('muscatDemo') === 'true';
const account = document.querySelector('#account-link');
const dropdown = document.querySelector('.account-menu');
function logout() {
 sessionStorage.removeItem('muscatDemo');
 location.href = 'login.html';
}
if (loggedIn) {
 account.textContent = 'حسابي';
 account.href = 'dashboard.html';
 account.setAttribute('aria-expanded','false');
 account.addEventListener('click', e => {
  e.preventDefault();
  dropdown.hidden = !dropdown.hidden;
  account.setAttribute('aria-expanded', String(!dropdown.hidden));
 });
 document.querySelector('#nav-logout').addEventListener('click', logout);
 document.addEventListener('click', e => {
  if (!e.target.closest('.account')) {
   dropdown.hidden = true;
   account.setAttribute('aria-expanded','false');
  }
 });
 const hero = document.querySelector('#hero-login');
 if (hero) {hero.href = 'dashboard.html'; hero.textContent = 'لوحة الطالب ←';}
}
const show = document.querySelector('#show-password');
if (show) show.addEventListener('click', () => {
 const field = document.querySelector('#password');
 field.type = field.type === 'password' ? 'text' : 'password';
 show.textContent = field.type === 'password' ? 'إظهار' : 'إخفاء';
});
const form = document.querySelector('#login-form');
if (form) form.addEventListener('submit', e => {
 e.preventDefault();
 if (document.querySelector('#username').value.trim() === 'student' && document.querySelector('#password').value === '1234') {
  sessionStorage.setItem('muscatDemo','true');
  location.href = 'dashboard.html';
 } else document.querySelector('#error').textContent = 'بيانات الدخول غير صحيحة.';
});
if (document.querySelector('.dashboard')) {
 if (!loggedIn) location.replace('login.html');
 document.querySelector('#logout').addEventListener('click',logout);
}