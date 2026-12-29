// Checkout; guardo los datos de los pasos de la compra, y lo muestra en el review
const SHIPPING_FORM = document.getElementById('shipping-form')
const PAYMENT_FORM = document.getElementById('payment-form')
const REVIEW_ADDRESS = document.getElementById('review-address')
const REVIEW_PAYMENT = document.getElementById('review-payment')

// review del checkout
const CHECKOUT_LIST = document.getElementById('checkout-items')
const CHECKOUT_SUBTOTAL = document.getElementById('checkout-subtotal')
const CHECKOUT_SHIPPING = document.getElementById('checkout-shipping')
const CHECKOUT_TOTAL = document.getElementById('checkout-total')
const PLACE_ORDER = document.getElementById('place-order')
const ORDER_NUMBER = document.getElementById('order-number')

// envío gratis si el pedido pasa los 50€, y si no suma 4.95€
const FREE_SHIPPING = 50
const SHIPPING_PRICE = 4.95

// datos del pedido guardados, si es el primer pedido está vacio
let order = JSON.parse(localStorage.getItem('order')) || {}

// cantidad total del pedido; inicializado en 0
let orderTotal = 0

const saveOrder = () => {
    localStorage.setItem('order', JSON.stringify(order))
}

// añade un valor si está vacío
const fillInput = (id, value) => {
    const input = document.getElementById(id)
    if (input.value === '' && value) {
        input.value = value
    }
}

// si se ha iniciado sesión, se usan los datos del localStorage
const fillFromAccount = () => {
    // los datos del pedido
    fillInput('ship-first-name', order.firstName)
    fillInput('ship-last-name', order.lastName)
    fillInput('ship-address', order.address)
    fillInput('ship-postal', order.postalCode)
    fillInput('ship-city', order.city)
    fillInput('ship-country', order.country)
    fillInput('card-name', order.cardName)

    //si ha iniciado sesión: el pedido va a su email
    //y si no, los datos se rellenan con los datos que se rellenan en los pasos del pedido
    if (isLoggedIn()) {
        order.email = user.email
        saveOrder()

        fillInput('ship-first-name', user.firstName)
        fillInput('ship-last-name', user.lastName)

        if (user.address) {
            fillInput('ship-address', user.address.address)
            fillInput('ship-postal', user.address.postalCode)
            fillInput('ship-city', user.address.city)
            fillInput('ship-country', user.address.country)
        }
    }
}

// muestro en el checkout los productos del pedido guardados en el localStorage
const renderCheckout = () => {
    let html = ''
    let subtotal = 0

    cart.forEach((item) => {
        subtotal += item.price * item.quantity
        html += `
            <li class="cart__item">
                <picture class="cart__image">
                    <source srcset="${item.image.avif}" media="(max-width: 768px)" type="image/avif">
                    <source srcset="${item.image.webp}" type="image/webp">
                    <img src="${item.image.jpg}" alt="${item.image.alt}" loading="lazy">
                </picture>
                <div class="cart__info">
                    <h3 class="cart__name">${item.name}</h3>
                    <p class="cart__variant">${item.variant} · ${item.quantity}</p>
                </div>
                <p class="cart__price">€${(item.price * item.quantity).toFixed(2)}</p>
            </li>`
    })

    // si el carrito está vacío
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_PRICE

    CHECKOUT_LIST.innerHTML = cart.length > 0 ? html : '<li class="cart__empty">Your cart is empty.</li>'
    CHECKOUT_SUBTOTAL.textContent = `€${subtotal.toFixed(2)}`
    CHECKOUT_SHIPPING.textContent = `€${shipping.toFixed(2)}`
    orderTotal = subtotal + shipping
    CHECKOUT_TOTAL.textContent = `€${orderTotal.toFixed(2)}`
}

// muestra los datos en el paso review
const renderReview = () => {
    if (order.address) {
        REVIEW_ADDRESS.innerHTML = `
            ${order.firstName} ${order.lastName}<br>
            ${order.address}<br>
            ${order.postalCode} ${order.city}, ${order.country}
            ${order.email ? `<br>${order.email}` : ''}`
    }

    // con Claude; quedaba bien esta información
    if (order.cardName) {
        // de la tarjeta solo guardo y enseño los 4 últimos números 
        REVIEW_PAYMENT.textContent = `${order.cardName} · ...${order.cardEnd}`
    }
}

// comprobar la contraseña despues del login
LOGIN_FORM.addEventListener('submit', fillFromAccount)

// guardo los datos del usuario, al hacer el formulario 
SHIPPING_FORM.addEventListener('submit', (event) => {
    event.preventDefault()
    order.firstName = getValue('ship-first-name')
    order.lastName = getValue('ship-last-name')
    order.address = getValue('ship-address')
    order.postalCode = getValue('ship-postal')
    order.city = getValue('ship-city')
    order.country = getValue('ship-country')
    saveOrder()
    renderReview()
    window.location.hash = 'payment'
})

// guardo los datos de la tarjeta, al hacer el formulario 
PAYMENT_FORM.addEventListener('submit', (event) => {
    event.preventDefault()
    order.cardName = getValue('card-name')
    order.cardEnd = getValue('card-number').slice(-4)
    saveOrder()
    renderReview()
    window.location.hash = 'review'
})

fillFromAccount()
renderReview()
renderCheckout()

// si se pulsa + o - en el carrito, se actualiza también el resumen del checkout
CART_LIST.addEventListener('click', renderCheckout)

// creo el numero del pedido en el localStorage
const placeOrder = () => {
    // sin productos no se puede hacer el pedido, no se crea ningun id
    if (cart.length === 0) {
        return
    }

    // número de pedido: #CR1056, #CR1057... (con ese formato)
    const count = Number(localStorage.getItem('orderCount')) || 0
    const number = `#CR${1056 + count}`
    localStorage.setItem('orderCount', count + 1)
    ORDER_NUMBER.textContent = number

    // con la sesión iniciada: guardo el pedido y la dirección en su cuenta (user.html)
    // si es como invitado el pedido no se guarda en ninguna cuenta
    if (isLoggedIn()) {
        let units = 0
        cart.forEach((item) => {
            units += item.quantity
        })

        // fecha del pedido: día/mes/año (getMonth empieza en 0, por eso + 1)
        const today = new Date()
        const date = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`

        const orders = JSON.parse(localStorage.getItem('orders')) || []
        orders.unshift({
            number: number,
            email: user.email,
            date: date,
            units: units,
            total: orderTotal,
            image: cart[0].image
        })
        localStorage.setItem('orders', JSON.stringify(orders))

        user.address = {
            address: order.address,
            postalCode: order.postalCode,
            city: order.city,
            country: order.country
        }
        localStorage.setItem('user', JSON.stringify(user))
    }

    // vacío el carrito y borro los datos del pedido
    cart = []
    saveCart()
    renderCart()
    order = {}
    localStorage.removeItem('order')
    window.location.hash = 'confirmed'
}

PLACE_ORDER.addEventListener('click', placeOrder)

// si ya se ha iniciado sesión previamente, se salta el primer paso del checkout
if (isLoggedIn() && window.location.hash === '') {
    window.location.hash = 'shipping'
}
