async function Gatos() {
    fetch("https://api.thecatapi.com/v1/images/search")
        .then(response => response.json())
        .then(datos => {
            const img = document.createElement("img")
            img.src = datos[0].url

            const imagenVieja = document.querySelector("img")

            if (imagenVieja) {
                imagenVieja.remove()
            }
            cajita.appendChild(img)
        })
}
Gatos()
boton.addEventListener("click", Gatos)