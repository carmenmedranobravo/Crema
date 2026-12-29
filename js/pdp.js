// Pdp; información de cada producto
const PARAMS = new URLSearchParams(window.location.search) // leo la id de la URL
const PRODUCT_ID = PARAMS.get('id') || 'moo-mug'// si no hay id, coge por defecto esta

// lee los datos del productos seleccionado de la id correspondiente (datos del json)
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

// sección de la ficha: está oculta con pdp--loading hasta que pdp.js la rellena -> con Claude
const PDP = document.getElementById('pdp')


let currentProduct = null // cuando aun no hay productos
let quantity = 1 // cuando se añade un producto, la cantidad es 1

// transforma el formato del precio para que aparezca el simbolo del € -> con Claude
const formatPrice = (price) => `€${price.toFixed(2)}`

// bucle para crear el rating del producto -> con Claude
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

// muestra la imagen del producto con 3 formatos
const createPicture = (image, className, lazy) => `
    <picture${className ? ` class="${className}"` : ''}>
        <source srcset="${image.avif}" media="(max-width: 768px)" type="image/avif">
        <source srcset="${image.webp}" type="image/webp">
        <img src="${image.jpg}" alt="${image.alt}"${lazy ? ' loading="lazy"' : ''}> 
    </picture>` // no carga la imagen hasta que se vaya a ver "lazy"

// datos del producto
const showProduct = (product) => {
    currentProduct = product // guardo el producto
    document.title = `Crema | ${product.name}` // titulo de la pestaña junto al nombre del producto

    RATING.innerHTML = `${createStars(product.rating)} (${product.reviews})` // estrellas del ranking
    // datos del producto
    NAME.textContent = product.name
    PRICE.textContent = formatPrice(product.price)
    DESCRIPTION.textContent = product.description
    ADD_BUTTON.textContent = `Add to cart · ${formatPrice(product.price)}`
    DETAILS.textContent = product.details
    CARE.textContent = product.care
    SHIPPING.textContent = product.shipping

    // imágenes; la primera foto en grande, las otras dos debajo
    let gallery = ''
    product.images.forEach((image, index) => {
        if (index === 0) {
            gallery += `<div class="pdp__photos">${createPicture(image, 'pdp__photo', false)}</div>`
        } else {
            gallery += createPicture(image, '', true)
        }
    })
    GALLERY.innerHTML = gallery
    PDP.classList.remove('pdp--loading') // claude 
}

// carga el json y filtro por id
fetch('json/products.json')
    .then((response) => response.json()) // lo convierte en un array
    .then((products) => {
        const product = products.find((item) => item.id === PRODUCT_ID) || products[0] // busca en el producto con el mismo id
        showProduct(product)
    })
    .catch((error) => { // si algo falla
        console.error('No se ha podido cargar products.json', error)
        PDP.classList.remove('pdp--loading')
    })

// desplegables Details, Care y Shipping
const TOGGLES = document.querySelectorAll('.pdp__toggle')

TOGGLES.forEach((button) => {
    button.addEventListener('click', () => {
        button.parentElement.classList.toggle('active')
    })
})

// cantidad (- 1 +)
const removeUnit = () => {
    if (quantity > 1) { //nunca menos que 1, eso es que no hay producto
        quantity--
        QUANTITY.textContent = quantity
    }
}

const addUnit = () => {
    quantity++
    QUANTITY.textContent = quantity
}

MINUS.addEventListener('click', removeUnit)
PLUS.addEventListener('click', addUnit)

// al hacer 'click', si hay producto; llama a addToCart de cart.js
const addProduct = () => {
    if (currentProduct) {
        addToCart(currentProduct, quantity)
        quantity = 1
        QUANTITY.textContent = quantity
    }
}

ADD_BUTTON.addEventListener('click', addProduct)