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
const SEARCH_CLEAR = document.getElementById('search-clear')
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
    SEARCH_CLEAR.classList.toggle('active', SEARCH_INPUT.value !== '')
    const text = SEARCH_INPUT.value.toLowerCase()

    // buscador vacío: vuelven las sugerencias de siempre, en lista
    if (text === '') {
        SEARCH_RESULTS.innerHTML = DEFAULT_SUGGESTIONS
        SEARCH_RESULTS.classList.remove('search__list--grid')
        return
    }

    const results = allProducts.filter((product) => product.name.includes(text))

    let list = ''
    results.forEach((product) => {
        const image = product.images[0]
        list += `
            <li>
                <a href="pdp.html?id=${product.id}" class="search__item">
                    <picture>
                        <source srcset="${image.avif}" type="image/avif">
                        <source srcset="${image.webp}" type="image/webp">
                        <img src="${image.jpg}" alt="${image.alt}">
                    </picture>
                    <div class="search__info">
                        <span>${product.name}</span>
                        <span>€${product.price.toFixed(2)}</span>
                    </div>
                </a>
            </li>`
    })

    if (results.length === 0) {
        list = '<li>no products found</li>'
    }

    SEARCH_RESULTS.innerHTML = list
    SEARCH_RESULTS.classList.add('search__list--grid')
})

SEARCH_CLEAR.addEventListener('click', () => {
    SEARCH_INPUT.value = ''
    SEARCH_INPUT.dispatchEvent(new Event('input'))
    SEARCH_INPUT.focus()
})

/*-------------------------------------------------------------*/

// en sugestions aparece "sets & gifts", quiero que lleve al cta de about
if (window.location.hash === '#gifts') {
    const CTA_LINKS = document.querySelectorAll('.cta__link')
    CTA_LINKS[0].classList.remove('cta__link--active')
    CTA_LINKS[2].classList.add('cta__link--active')
    document.querySelector('.cta__block--tabs').classList.add('cta__block--gifts')
}