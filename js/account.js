// Login y registro; guardado en el localStorage para hacer una simulación real de lo que sería una compra.
const REGISTER_FORM = document.getElementById('register-form')
const LOGIN_FORM = document.getElementById('login-form')
const LOGIN_ERROR = document.getElementById('login-error')

// Registro usuario -> null si todavía no hay ninguno
let user = JSON.parse(localStorage.getItem('user'))

// con el id, lee el valor
const getValue = (id) => document.getElementById(id).value.trim()

// comprobar que ha iniciado sesión
const isLoggedIn = () => localStorage.getItem('loggedIn') === 'true' && user !== null

// guarda los datos del registro y, va al login
if (REGISTER_FORM) {
    REGISTER_FORM.addEventListener('submit', (event) => {
        event.preventDefault()
        user = {
            firstName: getValue('first-name'),
            lastName: getValue('last-name'),
            email: getValue('email'),
            password: getValue('password')
        }
        localStorage.setItem('user', JSON.stringify(user))
        window.location.href = REGISTER_FORM.getAttribute('action')
    })
}

// inicia sesión y si a la hora de realizar el pedido; 
// y si a la hora de realizar el pedido; el email y la contraseña coinciden con los del registro, 
// va a la página del user en login y a #shipping en el checkout
if (LOGIN_FORM) {
    LOGIN_FORM.addEventListener('submit', (event) => {
        event.preventDefault()
        const email = getValue('email')
        const password = getValue('password')

        if (user !== null && user.email === email && user.password === password) {
            localStorage.setItem('loggedIn', 'true')
            LOGIN_ERROR.textContent = ''
            window.location.href = LOGIN_FORM.getAttribute('action')
        } else {
            localStorage.setItem('loggedIn', 'false')
            LOGIN_ERROR.textContent = 'Email or password is incorrect.'
        }
    })
}
