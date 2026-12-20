// Mi cuenta (user.html): enseña los datos guardados en localStorage
// (user, getValue e isLoggedIn vienen de account.js)
const USER_GREETING = document.getElementById('user-greeting')
const USER_ORDERS = document.getElementById('user-orders')
const USER_ADDRESS = document.getElementById('user-address')
const DETAILS_FORM = document.getElementById('details-form')
const DETAILS_MESSAGE = document.getElementById('details-message')
const LOGOUT = document.getElementById('logout')

const showUser = () => {
    USER_GREETING.textContent = `hi, ${user.firstName}`

    // account details: relleno el formulario con sus datos
    document.getElementById('user-first-name').value = user.firstName
    document.getElementById('user-last-name').value = user.lastName
    document.getElementById('user-email').value = user.email

    // addresses: la dirección se guarda al hacer el primer pedido (checkout.js)
    if (user.address) {
        USER_ADDRESS.innerHTML = `
            ${user.firstName} ${user.lastName}<br>
            ${user.address.address}<br>
            ${user.address.postalCode} ${user.address.city}, ${user.address.country}`
    }

    // orders: solo los pedidos hechos con este email
    const orders = JSON.parse(localStorage.getItem('orders')) || []
    const myOrders = orders.filter((order) => order.email === user.email)

    if (myOrders.length > 0) {
        let html = ''
        myOrders.forEach((order) => {
            html += `
                <li class="user__order">
                    <picture class="cart__image">
                        <source srcset="${order.image.avif}" type="image/avif">
                        <source srcset="${order.image.webp}" type="image/webp">
                        <img src="${order.image.jpg}" alt="${order.image.alt}">
                    </picture>
                    <div class="user__info">
                        <p class="user__number">Order ${order.number}</p>
                        <p class="user__date">${order.date} · ${order.units === 1 ? '1 item' : `${order.units} items`}</p>
                        <span class="user__status">Processing</span>
                    </div>
                    <p class="user__total">€${order.total.toFixed(2)}</p>
                </li>`
        })
        USER_ORDERS.innerHTML = html
    }
}

// Si no ha iniciado sesión, a login
if (!isLoggedIn()) {
    window.location.href = 'login.html'
} else {
    showUser()
}

// Save changes: actualizo los datos de la cuenta
DETAILS_FORM.addEventListener('submit', (event) => {
    event.preventDefault()

    // si cambia el email, sus pedidos pasan al email nuevo
    const orders = JSON.parse(localStorage.getItem('orders')) || []
    orders.forEach((order) => {
        if (order.email === user.email) {
            order.email = getValue('user-email')
        }
    })
    localStorage.setItem('orders', JSON.stringify(orders))

    user.firstName = getValue('user-first-name')
    user.lastName = getValue('user-last-name')
    user.email = getValue('user-email')
    localStorage.setItem('user', JSON.stringify(user))
    USER_GREETING.textContent = `hi, ${user.firstName}`
    DETAILS_MESSAGE.textContent = 'Changes saved.'
})

// Log out: cierro la sesión y borro los datos del pedido a medias
// (el enlace ya lleva a index.html)
LOGOUT.addEventListener('click', () => {
    localStorage.setItem('loggedIn', 'false')
    localStorage.removeItem('order')
})
