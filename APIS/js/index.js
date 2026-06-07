const cajita = document.getElementById("cajita")
const boton = document.getElementById("boton")
async function Gatos() {
    try {
        const peticion = await fetch("https://api.thecatapi.com/v1/images/search")
        const respuesta = await peticion.json()

        const img = document.createElement("img")
    img.src = respuesta[0].url
    img.height = 500

    const imagenVieja = document.querySelector("img")

    if (imagenVieja) {
        imagenVieja.remove()
    }
    cajita.appendChild(img)
    } catch (error) {
        console.log("la conexion no funciono")
    }

}

Gatos()
boton.addEventListener("click", Gatos)