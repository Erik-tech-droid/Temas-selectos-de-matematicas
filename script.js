// Abrir/cerrar temas
document.querySelectorAll(".titulo-tema").forEach(titulo => {
    titulo.addEventListener("click", () => {
        const contenido = titulo.nextElementSibling;
        contenido.style.display = contenido.style.display === "block" ? "none" : "block";
    });
});

// Clic en el menú lateral
document.querySelectorAll("#lista-temas li").forEach(item => {
    item.addEventListener("click", () => {
        const id = item.getAttribute("data-target");
        document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    });
});

// Buscador
document.getElementById("buscador").addEventListener("input", e => {
    const texto = e.target.value.toLowerCase();
    document.querySelectorAll("#lista-temas li").forEach(li => {
        li.style.display = li.textContent.toLowerCase().includes(texto) ? "block" : "none";
    });
});
