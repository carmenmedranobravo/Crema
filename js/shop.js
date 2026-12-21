// Shop; filtro de selección de tipo de productos
const FILTERS = document.querySelectorAll('.filters__pill[data-filter]')
const CARDS = document.querySelectorAll('.products__card')

FILTERS.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter

        // marco el filtro pulsado y desmarco el marcado anterior
        FILTERS.forEach((pill) => {
            pill.classList.remove('filters__pill--active')
        })
        button.classList.add('filters__pill--active')

        // enseño solo las tazas cuyo nombre lleva "mug" o "cup"
        CARDS.forEach((card) => {
            const name = card.querySelector('.products__word').textContent

            if (filter === 'all' || name.includes(filter)) { // si elige "shop all" muestra todos los productos
                card.classList.remove('hidden')
            } else {
                card.classList.add('hidden')
            }
        })
    })
})
