const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
        
        // Função para alternar o menu
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

        // Fechar o menu ao clicar em um link (apenas em mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    });
});

//plyr video player
