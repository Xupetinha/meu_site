const btn = document.getElementById("dark-btn");
btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
}); 

function abrirModal(titulo, texto) {
    document.getElementById("modal-titulo").innerText = titulo;
    document.getElementById("modal-texto").innerText = texto;
    document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}
