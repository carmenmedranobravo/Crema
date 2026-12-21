// cambio los TABS a JavaScript
// al pulsar (o pasar el ratón por) una categoría, se ve su foto y su texto
const CTA_LINKS = document.querySelectorAll('.cta__link')
const CTA_PHOTOS = document.querySelectorAll('.cta__photo')
const CTA_TEXTS = document.querySelectorAll('.cta__text')

// quito el active de todos y los pongo al botón, la foto y el texto de esa posición
const showTab = (index) => {
    CTA_LINKS.forEach((link) => {
        link.classList.remove('active')
    })
    CTA_PHOTOS.forEach((photo) => {
        photo.classList.remove('active')
    })
    CTA_TEXTS.forEach((text) => {
        text.classList.remove('active')
    })

    CTA_LINKS[index].classList.add('active')
    CTA_PHOTOS[index].classList.add('active')
    CTA_TEXTS[index].classList.add('active')
}

CTA_LINKS.forEach((link, index) => {
    link.addEventListener('click', () => {
        showTab(index)
    })

    link.addEventListener('mouseenter', () => {
        showTab(index)
    })
})

// "sets & gifts" del buscador lleva a about.html#gifts
if (window.location.hash === '#gifts') {
    showTab(2)
}
