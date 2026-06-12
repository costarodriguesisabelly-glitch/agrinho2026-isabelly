document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efeito no Cabeçalho ao rolar a página (Scroll)
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            header.style.backgroundColor = '#ffffff';
        } else {
            header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        }
    });

    // 2. Rolagem Suave (Smooth Scroll) para os links do menu
    const linksDoMenu = document.querySelectorAll('nav ul li a, .btn');

    linksDoMenu.forEach(link => {
        link.addEventListener('click', (evento) => {
            // Verifica se o link é interno (começa com #)
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                evento.preventDefault(); // Impede o salto brusco padrão
                
                const secaoAlvo = document.querySelector(href);
                
                if (secaoAlvo) {
                    // Calcula a posição descontando a altura do cabeçalho fixo
                    const alturaHeader = header.offsetHeight;
                    const posicaoSecao = secaoAlvo.offsetTop - alturaHeader;

                    window.scrollTo({
                        top: posicaoSecao,
                        behavior: 'smooth' // Faz o efeito de deslizar suavemente
                    });
                }
            }
        });
    });
});