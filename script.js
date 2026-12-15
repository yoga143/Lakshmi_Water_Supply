const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('order-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello Lakshmi Water Supply, I would like to place an enquiry/order.',
    `Name: ${data.get('name')}`,
    `Requirement: ${data.get('product')}`,
    `Quantity: ${data.get('quantity') || 'Not specified'}`,
    `Delivery area: ${data.get('area') || 'Not specified'}`,
    `Details: ${data.get('details') || 'None'}`
  ].join('\n');
  window.open(`https://wa.me/917022300225?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});