// Popup menu
const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')

TRIGGER_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.add('active')
})

CLOSE_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.remove('active')
})

/*-------------------------------------------------------------*/

// SEARCH Y CART
const SEARCH = document.getElementById('search')
const CART = document.getElementById('cart')
const OPEN_SEARCH = document.querySelectorAll('.open-search')
const OPEN_CART = document.querySelectorAll('.open-cart')
const CLOSE_DRAWER = document.querySelectorAll('.close-drawer') // ambos para el mismo porque hace la misma funcionabilidad


OPEN_SEARCH.forEach((button) => {
    button.addEventListener('click', () => {
        POPUP_MENU.classList.remove('active')
        SEARCH.classList.add('active')
    })
})

OPEN_CART.forEach((button) => {
    button.addEventListener('click', () => {
        POPUP_MENU.classList.remove('active')
        CART.classList.add('active')
    })
})

CLOSE_DRAWER.forEach((button) => {
    button.addEventListener('click', () => {
        SEARCH.classList.remove('active')
        CART.classList.remove('active')
    })
})

/*-------------------------------------------------------------*/

// BUSCADOR

const SEARCH_INPUT = document.getElementById('search-input')
const SEARCH_RESULTS = document.getElementById('search-results')
let allProducts = []

// cargo los productos una vez
fetch('json/products.json')
    .then((response) => response.json())
    .then((products) => {
        allProducts = products
    })

// guardo las sugerencias que vienen en el HTML
const DEFAULT_SUGGESTIONS = SEARCH_RESULTS.innerHTML

// cada vez que se escribe una letra
SEARCH_INPUT.addEventListener('input', () => {
    const text = SEARCH_INPUT.value.toLowerCase()

    // buscador vacío: vuelven las sugerencias de siempre
    if (text === '') {
        SEARCH_RESULTS.innerHTML = DEFAULT_SUGGESTIONS
        return
    }

    const results = allProducts.filter((product) => product.name.includes(text))

    let list = ''
    results.forEach((product, index) => {
        if (index < 4) {
            list += `<li><a href="pdp.html?id=${product.id}">${product.name}</a></li>`
        }
    })

    if (results.length === 0) {
        list = '<li>no products found</li>'
    }

    SEARCH_RESULTS.innerHTML = list
})

/*-------------------------------------------------------------*/

// en sugestions aparece "sets & gifts", quiero que lleve al cta de about
if (window.location.hash === '#gifts') {
    const CTA_LINKS = document.querySelectorAll('.cta__link')
    CTA_LINKS[2].focus({ preventScroll: true })
}