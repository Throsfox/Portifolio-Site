/*Botão pro controle do tema claro e escuro */
const botao = document.getElementById("botao-darkmode");

function aplicarTema(escuro) {
    if (escuro) {
        document.body.classList.add("dark-mode");
        botao.textContent = "🌙";
    } else {
        document.body.classList.remove("dark-mode");
        botao.textContent = "☀️";
    }
}

botao.addEventListener("click", () => {
    if (document.body.classList.contains("dark-mode")) {
        aplicarTema(false);
        try {
            localStorage.setItem("tema", "claro");
        } catch (e) {}
    } else {
        aplicarTema(true);
        try {
            localStorage.setItem("tema", "escuro");
        } catch (e) {}
    }
});

/*Guardar o tema da página */
let temaSalvo = null;
try {
    temaSalvo = localStorage.getItem("tema");
} catch (e) {}

if (temaSalvo === "escuro") {
    aplicarTema(true);
} else if (temaSalvo === "claro") {
    aplicarTema(false);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    aplicarTema(true);
}

/*Aumentar imagem para melhor visualização*/
const visualizador = document.getElementById("visualizador");
const imagemGrande = document.getElementById("imagemGrande");

if (visualizador) {
    document.querySelectorAll(".cardProj img, .cardCerti img, .ImgReali img").forEach(img => {
        img.addEventListener("click", () => {
            imagemGrande.src = img.src;
            visualizador.classList.add("aberto");
        });
    });

    visualizador.addEventListener("click", () => {
        visualizador.classList.remove("aberto");
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            visualizador.classList.remove("aberto");
        }
    });
}

/* Menu lateral */
const botaoMenu = document.getElementById("botao-menu");
const menuLateral = document.getElementById("navButtons");

function alternarMenu(abrir) {
    menuLateral.classList.toggle("aberto", abrir);
    botaoMenu.setAttribute("aria-expanded", abrir);
    botaoMenu.textContent = abrir ? "✕" : "☰";
}

botaoMenu.addEventListener("click", () => {
    alternarMenu(!menuLateral.classList.contains("aberto"));
});

document.addEventListener("click", (e) => {
    if (!menuLateral.contains(e.target) && !botaoMenu.contains(e.target)) {
        alternarMenu(false);
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        alternarMenu(false);
    }
});