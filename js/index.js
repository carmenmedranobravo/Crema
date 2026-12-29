// Popup Menu
const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')
const openMenu = () => {
    POPUP_MENU.classList.add('active')
}

const closeMenu = () => {
    POPUP_MENU.classList.remove('active')
}

TRIGGER_MENU.addEventListener('click', openMenu)
CLOSE_MENU.addEventListener('click', closeMenu)

/*-------------------------------------------------------------*/

// Popup Search y Cart
const SEARCH = document.getElementById('search')
const CART = document.getElementById('cart')
const OPEN_SEARCH = document.querySelectorAll('.open-search')
const OPEN_CART = document.querySelectorAll('.open-cart')
const CLOSE_DRAWER = document.querySelectorAll('.close-drawer') // ambos para el mismo porque hace la misma funcionabilidad

// Para Search
const openSearch = () => {
    closeMenu()
    SEARCH.classList.add('active')
}

OPEN_SEARCH.forEach((button) => {
    button.addEventListener('click', openSearch)
})

// Para Cart
const openCart = () => {
    closeMenu()
    CART.classList.add('active')
}

OPEN_CART.forEach((button) => {
    button.addEventListener('click', openCart)
})

// Se cierran Search y Cart con el mismo botón
const closeDrawers = () => {
    SEARCH.classList.remove('active')
    CART.classList.remove('active')
}

CLOSE_DRAWER.forEach((button) => {
    button.addEventListener('click', closeDrawers)
})

/*-------------------------------------------------------------*/

// si ha iniciado sesión, account lleva a user.html en vez de a login.html
const ACCOUNT_LINKS = document.querySelectorAll('a[href="login.html"]')

if (localStorage.getItem('loggedIn') === 'true') {
    ACCOUNT_LINKS.forEach((link) => {
        link.setAttribute('href', 'user.html')
    })
}