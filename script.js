document.addEventListener('DOMContentLoaded', () => {
  const themeSelect = document.getElementById('theme-select');

  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.className = savedTheme;
  themeSelect.value = savedTheme;

  themeSelect.addEventListener('change', (e) => {
    const selectedTheme = e.target.value;
    document.body.className = selectedTheme;
    localStorage.setItem('theme', selectedTheme);
  });

  const viewButtons = document.querySelectorAll('.view-btn');
  viewButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      alert(`Details of Project ${index + 1}:\nMore information coming soon!`);
    });
  });
});
