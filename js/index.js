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

// search y cart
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
