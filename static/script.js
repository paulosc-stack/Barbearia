// ====================
// SCROLL (animações)
// ====================

const secoes = document.querySelectorAll("section");

function mostrarSecoes() {
    const alturaTela = window.innerHeight;

    secoes.forEach(secao => {
        const topo = secao.getBoundingClientRect().top;

        if (topo < alturaTela - 100) {
            secao.classList.add("ativo");
        }
    });
}

window.addEventListener("scroll", mostrarSecoes);
window.addEventListener("load", mostrarSecoes);

 // ====================
 // MENU (abrir/fechar)
 // ====================

 function abrirMenu() {
    const menu = document.getElementById("menu");
    if (menu) {
        menu.classList.toggle("ativo");
    }
 }

 const linksMenu = document.querySelectorAll("#menu a");

 linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("menu");
        if (menu) {
            menu.classList.remove("ativo"); // Fecha o menu ao clicar em um link
        }

    });
 });

 // ====================
 // NAVEGAÇÃO SUAVE
 // ====================

const links = document.querySelectorAll("nav a");

 links.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));
        
        if (destino) {
            destino.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
 });

 // ====================
 // BOTÃO WHATSAPP
 // ====================

 const botao = document.querySelector(".whatsapp-btn");

 if (botao) {
     botao.addEventListener("click", () => {
       alert("Você será redirecionado para o WhatsApp 📲");
     });
 }

 // ====================
 // TEXTO (efeito digitação)
 // ====================

 const mensagem = document.getElementById("mensagem");
 const texto = "Bem-vindo à BARBERAUPP 🔥";
 let i = 0;

 if (mensagem) {
    function digitar() {
       if (i < texto.length) {
           mensagem.textContent += texto[i]
           i++;
           setTimeout(digitar, 50);
        }
    }

    digitar();
 }
