// Shop; filtro de selección de tipo de productos
const FILTERS = document.querySelectorAll('.filters__pill[data-filter]')
const PRODUCTS = document.getElementById('shop-products')

FILTERS.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter

        // marco el filtro pulsado y desmarco el marcado anterior
        FILTERS.forEach((pill) => {
            pill.classList.remove('filters__pill--active')
        })
        button.classList.add('filters__pill--active')

        // la clase va en el contenedor y el CSS oculta las tazas que no son de ese tipo
        PRODUCTS.classList.remove('products__content--mug', 'products__content--cup')
        if (filter !== 'all') { // si elige "shop all" muestra todos los productos
            PRODUCTS.classList.add(`products__content--${filter}`)
        }
    })
})