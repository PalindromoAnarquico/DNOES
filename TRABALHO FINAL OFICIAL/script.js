document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = 'Modo Escuro';
  toggleBtn.style.margin = '1em';
  toggleBtn.style.padding = '0.5em 1em';
  toggleBtn.style.borderRadius = '4px';
  toggleBtn.style.border = 'none';
  toggleBtn.style.cursor = 'pointer';
  toggleBtn.style.backgroundColor = '#003366';
  toggleBtn.style.color = 'white';

  document.body.insertBefore(toggleBtn, document.body.firstChild);

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
});
