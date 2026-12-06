
// ANIMAÇÃO AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(
  '.hero-copy, .hero-art, .copy, .person-wrap, .step, .platform-copy, .platform-shot, .timeline-item, .data-cards article, .closing-copy, .closing img'
);

elementos.forEach(elemento => {
  elemento.classList.add('reveal');
});

const observer = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observer.unobserve(entrada.target);
    }
  });
}, {
  threshold: 0.15
});

elementos.forEach(elemento => {
  observer.observe(elemento);
});


// DESTAQUE DAS ETAPAS

const etapas = document.querySelectorAll('.step');

etapas.forEach(etapa => {
  etapa.addEventListener('click', () => {

    etapas.forEach(item => {
      item.classList.remove('active');
    });

    etapa.classList.add('active');

  });
});


// ANIMAÇÃO DOS CARDS

const cards = document.querySelectorAll('.data-cards article');

cards.forEach(card => {

  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
    card.style.transition = 'transform 0.3s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });

});


// MENU DE NAVEGAÇÃO

const links = document.querySelectorAll('.site-header nav a');

links.forEach(link => {

  link.addEventListener('click', evento => {

    const destino = document.querySelector(
      link.getAttribute('href')
    );

    if (destino) {
      evento.preventDefault();

      destino.scrollIntoView({
        behavior: 'smooth'
      });
    }

  });

});


// ANIMAÇÃO DO TEXTO PRINCIPAL

const titulo = document.querySelector('.hero h1');

if (titulo) {
  titulo.style.opacity = '0';

  setTimeout(() => {
    titulo.style.transition = 'opacity 1s ease';
    titulo.style.opacity = '1';
  }, 200);
}


// ANO AUTOMÁTICO NO CONSOLE

console.log('Site Binho carregado com sucesso!');
