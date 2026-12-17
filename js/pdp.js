// PDP: muestra el producto que llega en la URL, por ejemplo pdp.html?id=moo-mug

// 1. Leo el id de la URL (si no hay, enseño el moo cup)
const PARAMS = new URLSearchParams(window.location.search)
const PRODUCT_ID = PARAMS.get('id') || 'moo-mug'

// 2. Huecos de pdp.html que voy a rellenar
const GALLERY = document.getElementById('pdp-gallery')
const RATING = document.getElementById('pdp-rating')
const NAME = document.getElementById('pdp-name')
const PRICE = document.getElementById('pdp-price')
const DESCRIPTION = document.getElementById('pdp-description')
const ADD_BUTTON = document.getElementById('pdp-add')
const DETAILS = document.getElementById('pdp-details')
const CARE = document.getElementById('pdp-care')
const SHIPPING = document.getElementById('pdp-shipping')

// 27 → "€27.00"
const formatPrice = (price) => `€${price.toFixed(2)}`

// 4.5 → 4 estrellas llenas, 1 media y ninguna vacía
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

// Un <picture> con avif, webp y jpg
const createPicture = (image, className, lazy) => `
    <picture${className ? ` class="${className}"` : ''}>
        <source srcset="${image.avif}" type="image/avif">
        <source srcset="${image.webp}" type="image/webp">
        <img src="${image.jpg}" alt="${image.alt}"${lazy ? ' loading="lazy"' : ''}>
    </picture>`

// 3. Pinto el producto en la página
const showProduct = (product) => {
    document.title = `Crema | ${product.name}`

    RATING.innerHTML = `${createStars(product.rating)} (${product.reviews})`
    NAME.textContent = product.name
    PRICE.textContent = formatPrice(product.price)
    DESCRIPTION.textContent = product.description
    ADD_BUTTON.textContent = `Add to cart · ${formatPrice(product.price)}`
    DETAILS.textContent = product.details
    CARE.textContent = product.care
    SHIPPING.textContent = product.shipping

    // La primera foto va dentro de .pdp__photos; las demás, debajo
    const [firstImage, ...otherImages] = product.images
    let gallery = `<div class="pdp__photos">${createPicture(firstImage, 'pdp__photo', false)}</div>`
    otherImages.forEach((image) => {
        gallery += createPicture(image, '', true)
    })
    GALLERY.innerHTML = gallery
}

// 4. Cargo el JSON y busco el producto por su id
fetch('json/products.json')
    .then((response) => response.json())
    .then((products) => {
        const product = products.find((item) => item.id === PRODUCT_ID) || products[0]
        showProduct(product)
    })
    .catch((error) => {
        console.error('No se ha podido cargar products.json', error)
    })
