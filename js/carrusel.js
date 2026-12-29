// Carrusel "you + crema"
const SOCIAL_CONTENT = document.getElementById('social-content')
const SOCIAL_BAR = document.getElementById('social-bar')
const SOCIAL_PREV = document.getElementById('social-prev')
const SOCIAL_NEXT = document.getElementById('social-next')
const SOCIAL_CARDS = document.querySelectorAll('.social__card')

// movimiento que hace con cada 'click': una foto + el hueco entre fotos -> con Claude
const getStep = () => {
    return SOCIAL_CARDS[1].offsetLeft - SOCIAL_CARDS[0].offsetLeft
}

// actualiza la barra deslizante
const updateCarousel = () => {
    // lo que se puede deslizar en total y lo que lleva deslizado
    const maxScroll = SOCIAL_CONTENT.scrollWidth - SOCIAL_CONTENT.clientWidth
    const position = Math.ceil(SOCIAL_CONTENT.scrollLeft)

    // de 0 a 1 según lo que lleva de recorrido
    let progress = 0
    if (maxScroll > 0) {
        progress = position / maxScroll
    }

    // la barra empieza en un 25% y llega al 100% al final -> con Claude
    SOCIAL_BAR.style.width = `${25 + progress * 75}%`

    // flecha izquierda 'desactivada' al inicio
    if (position <= 0) {
        SOCIAL_PREV.disabled = true
    } else {
        SOCIAL_PREV.disabled = false
    }

    // flecha derecha 'desactivada' al final
    if (position >= maxScroll) {
        SOCIAL_NEXT.disabled = true
    } else {
        SOCIAL_NEXT.disabled = false
    }
}

const showPrev = () => {
    SOCIAL_CONTENT.scrollBy(-getStep(), 0)
}

const showNext = () => {
    SOCIAL_CONTENT.scrollBy(getStep(), 0)
}

SOCIAL_PREV.addEventListener('click', showPrev)
SOCIAL_NEXT.addEventListener('click', showNext)

SOCIAL_CONTENT.addEventListener('scroll', updateCarousel) // actualiza el carrusel al deslizarse
window.addEventListener('resize', updateCarousel) // actualiza el carrusel al cambiar el tamaño

updateCarousel()
