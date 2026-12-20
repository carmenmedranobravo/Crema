const PARAMS = new URLSearchParams(window.location.search)
const PRODUCT_ID = PARAMS.get('id') || 'moo-mug'

const GALLERY = document.getElementById('pdp-gallery')
const RATING = document.getElementById('pdp-rating')
const NAME = document.getElementById('pdp-name')
const PRICE = document.getElementById('pdp-price')
const DESCRIPTION = document.getElementById('pdp-description')
const ADD_BUTTON = document.getElementById('pdp-add')
const DETAILS = document.getElementById('pdp-details')
const CARE = document.getElementById('pdp-care')
const SHIPPING = document.getElementById('pdp-shipping')
const MINUS = document.getElementById('pdp-minus')
const PLUS = document.getElementById('pdp-plus')
const QUANTITY = document.getElementById('pdp-quantity')
// sección de la ficha: se ve cuando pdp.js ya la ha rellenado (quito pdp--loading)
const PDP = document.querySelector('.pdp')

// producto que se está viendo y cantidad elegida
let currentProduct = null
let quantity = 1

// transforma el formato del precio para que aparezca el sibolo del €
const formatPrice = (price) => `€${price.toFixed(2)}`

// rating
const createStars = (rating) => {
    let stars = ''
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) {
            stars += '<i class="ri-star-fill"></i>'
        } else if (rating >= i - 0.5) {
            stars += '<i class="ri-star-half-fill"></i>'
        } else {
            stars += '<i class="ri-star-line"></i>'
        }
    }
    return stars
}

// image
const createPicture = (image, className, lazy) => `
    <picture${className ? ` class="${className}"` : ''}>
        <source srcset="${image.avif}" type="image/avif">
        <source srcset="${image.webp}" type="image/webp">
        <img src="${image.jpg}" alt="${image.alt}"${lazy ? ' loading="lazy"' : ''}>
    </picture>`

// datos del producto
const showProduct = (product) => {
    currentProduct = product
    document.title = `Crema | ${product.name}`

    RATING.innerHTML = `${createStars(product.rating)} (${product.reviews})`
    NAME.textContent = product.name
    PRICE.textContent = formatPrice(product.price)
    DESCRIPTION.textContent = product.description
    ADD_BUTTON.textContent = `Add to cart · ${formatPrice(product.price)}`
    DETAILS.textContent = product.details
    CARE.textContent = product.care
    SHIPPING.textContent = product.shipping

    // la primera foto en grande, las otras dos debajo
    let gallery = ''
    product.images.forEach((image, index) => {
        if (index === 0) {
            gallery += `<div class="pdp__photos">${createPicture(image, 'pdp__photo', false)}</div>`
        } else {
            gallery += createPicture(image, '', true)
        }
    })
    GALLERY.innerHTML = gallery
    PDP.classList.remove('pdp--loading')
}

// carga el json y filtro por id
fetch('json/products.json')
    .then((response) => response.json())
    .then((products) => {
        const product = products.find((item) => item.id === PRODUCT_ID) || products[0]
        showProduct(product)
    })
    .catch((error) => {
        console.error('No se ha podido cargar products.json', error)
        PDP.classList.remove('pdp--loading')
    })

// Desplegables Details, Care y Shipping
const TOGGLES = document.querySelectorAll('.pdp__toggle')

TOGGLES.forEach((button) => {
    button.addEventListener('click', () => {
        button.parentElement.classList.toggle('active')
    })
})

// Cantidad (- 1 +), nunca menos de 1
MINUS.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--
        QUANTITY.textContent = quantity
    }
})

PLUS.addEventListener('click', () => {
    quantity++
    QUANTITY.textContent = quantity
})

// Add to cart: addToCart está en cart.js
// el botón tiene la clase open-cart, así que además se abre el carrito (index.js)
ADD_BUTTON.addEventListener('click', () => {
    if (currentProduct) {
        addToCart(currentProduct, quantity)
        quantity = 1
        QUANTITY.textContent = quantity
    }
})
