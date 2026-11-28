const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress = document.querySelector('.scroll-progress span');
const revealItems = document.querySelectorAll('.reveal');
const journey = document.querySelector('.journey-track');
const journeyPhotos = [...document.querySelectorAll('.journey-photo')];
const journeySteps = [...document.querySelectorAll('.journey-step')];
const journeyCounter = document.querySelector('.counter-current');
const journeyDate = document.querySelector('.journey-copy .journey-date');
const journeyTitle = document.querySelector('.journey-copy h2');
const journeyDescription = document.querySelector('.journey-description');
const chapters = [
  { date: 'Around 2009 · A kindness in motion', title: 'It began with<br><em>not looking away.</em>', text: 'On her way to work on Kozhikode’s SM Street, Rani would stop to offer food, water or whatever help she could to people living on the streets. The work began long before the Trust had a name.' },
  { date: 'A turning point · Tali Temple', title: 'A meal found<br><em>its way.</em>', text: 'After an elderly care home had to close, food offered by Tali Temple brought Rani back to service. She and two student volunteers shared the meal with people waiting nearby.' },
  { date: '2017 · A wider circle of care', title: 'One day at<br><em>a time.</em>', text: 'Rani cooked again the next day. The food distribution continued, and volunteers and donors joined the work. Aashritha was formally registered in 2017.' }
];
let ticking = false;

function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pageProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progress.style.width = `${Math.max(0, Math.min(1, pageProgress)) * 100}%`;

  if (journey && window.innerWidth > 760 && !reduceMotion) {
    const rect = journey.getBoundingClientRect();
    const travel = Math.max(1, journey.offsetHeight - window.innerHeight);
    const raw = Math.min(1, Math.max(0, -rect.top / travel));
    const step = Math.min(2, Math.floor(raw * 3));
    const chapter = chapters[step];
    journeyPhotos.forEach((photo, index) => photo.classList.toggle('is-active', index === step));
    journeySteps.forEach((item, index) => item.classList.toggle('is-active', index === step));
    journeyCounter.textContent = `0${step + 1}`;
    journeyDate.textContent = chapter.date;
    journeyTitle.innerHTML = chapter.title;
    journeyDescription.textContent = chapter.text;
  }

  document.querySelectorAll('[data-depth]').forEach((element) => {
    const rect = element.getBoundingClientRect();
    const centerDelta = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
    const depth = Number(element.dataset.depth || 0);
    if (window.innerWidth > 760 && !reduceMotion) {
      const shift = Math.max(-12, Math.min(12, centerDelta * -18 * depth * 10));
      if (element.classList.contains('hero-visual')) element.style.transform = `translate3d(0, ${shift}px, 0) rotateY(${centerDelta * -1.1}deg)`;
      else element.style.transform = `perspective(1100px) translate3d(0, ${shift}px, 0) rotateX(${centerDelta * .65}deg)`;
    } else element.style.transform = '';
  });
  ticking = false;
}

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(updateScroll);
    ticking = true;
  }
}

if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else revealItems.forEach((item) => item.classList.add('is-visible'));

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  nav.classList.remove('is-open');
}));

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const topicSelect = contactForm.querySelector('[name="topic"]');
  const requestedTopic = new URLSearchParams(window.location.search).get('topic');
  if (requestedTopic) {
    const matchingOption = [...topicSelect.options].find((option) => option.textContent.toLowerCase() === requestedTopic.toLowerCase());
    if (matchingOption) topicSelect.value = matchingOption.value || matchingOption.textContent;
  }
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(contactForm);
    const topic = values.get('topic');
    const subject = encodeURIComponent('Website enquiry — ' + topic);
    const body = encodeURIComponent(
      'Name: ' + values.get('name') + '\n' +
      'Email: ' + values.get('email') + '\n' +
      'Phone: ' + (values.get('phone') || 'Not provided') + '\n\n' +
      'Topic: ' + topic + '\n\n' +
      'Message:\n' + values.get('message')
    );
    document.querySelector('#form-status').textContent = 'Your email app should open with this enquiry ready to send.';
    window.location.href = 'mailto:aashrithahealth@gmail.com?subject=' + subject + '&body=' + body;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
updateScroll();
