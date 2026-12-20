// Carrito
// lo guardo en localStorage; para simular un pedido
const CART_LIST = document.getElementById('cart-items')
const CART_TITLE = document.getElementById('cart-title')
const CART_SUBTOTAL = document.getElementById('cart-subtotal')
const CART_COUNTS = document.querySelectorAll('.cart-count')

// si no hay ningún producto en el localStorage -> cart(0)
let cart = JSON.parse(localStorage.getItem('cart')) || []

const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart))
}

// muestra los datos de los productos del pedido; guardado en el localStorage
const renderCart = () => {
    let html = ''
    let units = 0
    let subtotal = 0

    cart.forEach((item, index) => {
        units += item.quantity
        subtotal += item.price * item.quantity
        html += `
            <div class="cart__item">
                <a href="pdp.html?id=${item.id}" class="cart__link" aria-label="View ${item.name}">
                    <picture class="cart__image">
                        <source srcset="${item.image.avif}" type="image/avif">
                        <source srcset="${item.image.webp}" type="image/webp">
                        <img src="${item.image.jpg}" alt="${item.image.alt}">
                    </picture>
                </a>
                <div class="cart__info">
                    <h3 class="cart__name">${item.name}</h3>
                    <p class="cart__variant">${item.variant}</p>
                    <div class="cart__quantity">
                        <button type="button" class="cart__minus" data-index="${index}" aria-label="Remove one"><i class="ri-subtract-line"></i></button>
                        <span>${item.quantity}</span>
                        <button type="button" class="cart__plus" data-index="${index}" aria-label="Add one"><i class="ri-add-line"></i></button>
                    </div>
                </div>
                <p class="cart__price">€${(item.price * item.quantity).toFixed(2)}</p>
            </div>`
    })

    CART_LIST.innerHTML = cart.length > 0 ? html : '<p class="cart__empty">Your cart is empty.</p>'
    CART_TITLE.textContent = units === 1 ? '1 item' : `${units} items`
    CART_SUBTOTAL.textContent = `€${subtotal.toFixed(2)}`

    // con Claude; unificar el cart del popup y del header
    CART_COUNTS.forEach((count) => {
        count.textContent = units
    })

    // con Claude; si se cambian datos en el pedido, que se cambie en el checkout, mirar si existe antes
    if (typeof renderCheckout === 'function') {
        renderCheckout()
    }

    // aumentar o disminuir la cantidad de X producto (+/-)
    document.querySelectorAll('.cart__plus').forEach((button) => { // +
        button.addEventListener('click', () => {
            cart[button.dataset.index].quantity++
            saveCart()
            renderCart()
        })
    })

    document.querySelectorAll('.cart__minus').forEach((button) => { // -
        button.addEventListener('click', () => {
            const index = button.dataset.index
            cart[index].quantity--
            // si llega a 0 lo quito del carrito
            if (cart[index].quantity === 0) {
                cart.splice(index, 1)
            }
            saveCart()
            renderCart()
        })
    })
}

// en pdp.js si le doy a "add to cart" aumenta cart(0++)
const addToCart = (product, quantity) => {
    // si ya está en el carrito solo sumo la cantidad
    const item = cart.find((item) => item.id === product.id)

    if (item) {
        item.quantity += quantity
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            variant: product.shortDescription,
            price: product.price,
            image: product.images[0],
            quantity: quantity
        })
    }

    saveCart()
    renderCart()
}

renderCart()
