// Nanny Zamperine — interações do site

// Ano dinâmico no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Header: muda de sólido ao rolar
const header = document.getElementById('siteHeader');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu mobile
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Slider do hero — alterna suavemente entre as imagens
const slides = Array.from(document.querySelectorAll('.hero-slide'));
let current = 0;

setInterval(() => {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}, 5500);

// Reveal on scroll
const revealEls = document.querySelectorAll('.section, .highlight-card, .atuacao-card, .metodo-item, .testimonial-card, .faq-item');

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${Math.min(i % 4, 3) * 60}ms`;
  io.observe(el);
});

// Formulário de agendamento — monta mensagem e abre o WhatsApp
const appointmentForm = document.getElementById('appointmentForm');

appointmentForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = document.getElementById('f-nome').value.trim();
  const telefone = document.getElementById('f-telefone').value.trim();
  const objetivo = document.getElementById('f-obj').value;
  const modalidade = document.getElementById('f-modalidade').value;
  const data = document.getElementById('f-data').value;
  const hora = document.getElementById('f-hora').value;
  const mensagem = document.getElementById('f-mensagem').value.trim();

  if (!nome || !telefone) {
    alert('Por favor, preencha seu nome e telefone para continuar.');
    return;
  }

  const linhas = [
    'Olá! Gostaria de agendar uma avaliação nutricional.',
    '',
    `Nome: ${nome}`,
    `Telefone: ${telefone}`,
    `Objetivo: ${objetivo}`,
    `Modalidade: ${modalidade}`
  ];

  if (data) linhas.push(`Dia preferido: ${data}`);
  if (hora) linhas.push(`Horário preferido: ${hora}`);
  if (mensagem) linhas.push(`Mensagem: ${mensagem}`);

  const texto = encodeURIComponent(linhas.join('\n'));
  window.open(`https://wa.me/5521998633634?text=${texto}`, '_blank', 'noopener');
});