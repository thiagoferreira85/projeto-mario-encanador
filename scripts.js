const form = document.querySelector(".formulario-fale-conosco")
const mascara = document.querySelector(".mascara-formulario")

function MostrarForm() {
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mascara.style.visibility = "visible"
}

function EsconderForm() {
    form.style.left = "-300px" // Volta o formulário para a posição escondida
    form.style.transform = "translateX(0)" // Tira o efeito de centralizar
    mascara.style.visibility = "hidden" // Esconde a máscara escura
}











