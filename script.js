// script.js - Placeholder for SPA navigation or interactivity
// Add JS here if needed in the future

// Floating Back to Top button logic
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Improved smooth scroll for nav links with offset and scroll margin for sections
const navLinks = document.querySelectorAll('.nav-list a, .rich-menu a');
function scrollWithOffset(target) {
  const header = document.querySelector('.hero');
  const yOffset = header ? header.offsetHeight + 32 : 96;
  const y = target.getBoundingClientRect().top + window.pageYOffset - yOffset;
  window.scrollTo({ top: y, behavior: 'smooth' });
}
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) scrollWithOffset(target);
    }
  });
});
// Add scroll-margin-top to all main sections for native anchor offset
const mainSections = document.querySelectorAll('.container > section');
mainSections.forEach(section => {
  section.style.scrollMarginTop = '120px';
});

// Rich Menu Component
function createRichMenu() {
  const menu = document.createElement('nav');
  menu.className = 'rich-menu';
  menu.innerHTML = `
    <ul>
      <li><a href="#lists"><i class="fa-solid fa-list"></i><span>Lists</span></a></li>
      <li><a href="#tables"><i class="fa-solid fa-table"></i><span>Tables</span></a></li>
      <li><a href="#forms"><i class="fa-solid fa-pen-to-square"></i><span>Forms</span></a></li>
      <li><a href="#media"><i class="fa-solid fa-photo-film"></i><span>Media</span></a></li>
      <li><a href="#semantic"><i class="fa-solid fa-layer-group"></i><span>Semantic</span></a></li>
      <li><a href="#interactive"><i class="fa-solid fa-bolt"></i><span>Interactive</span></a></li>
    </ul>
    <div class="menu-actions">
      <button class="menu-action" title="Theme"><i class="fa-solid fa-moon"></i></button>
      <button class="menu-action" title="Help"><i class="fa-solid fa-circle-question"></i></button>
    </div>
  `;
  document.body.appendChild(menu);
}
createRichMenu();
// Toggle theme (light/dark) for fun
const themeBtn = document.querySelector('.rich-menu .menu-action[title="Theme"]');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
  });
}

// Enhanced interactive list items
// Toggle checked state on click for unordered list
const ulPanel = document.querySelector('ul.panel');
if (ulPanel) {
  ulPanel.addEventListener('click', function(e) {
    if (e.target && e.target.nodeName === 'LI') {
      e.target.classList.toggle('checked');
    }
  });
}
