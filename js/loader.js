// esto me lo ha hecho entero el Claude
// Animación mientras carga la pagina, solo para el index.html
const LOADER = document.getElementById('loader')
const MIN_TIME = 1800 // tiempo minimo de la animación
const START = performance.now()

const hideLoader = () => {
    // Lo que falta para llegar al tiempo mínimo (0 si ya ha pasado)
    const wait = Math.max(0, MIN_TIME - (performance.now() - START))

    setTimeout(() => {
        LOADER.classList.add('loader--hidden')
        document.body.classList.remove('is-loading')
    }, wait)
}

// Cuando termina la animación de subida, lo quito del HTML
const removeLoader = () => {
    LOADER.remove()
}

LOADER.addEventListener('transitionend', removeLoader)

// Si la página ya ha cargado, lo oculto ya; si no, espero al evento load
if (document.readyState === 'complete') {
    hideLoader()
} else {
    window.addEventListener('load', hideLoader)
}
