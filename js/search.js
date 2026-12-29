// Buscador
const SEARCH_INPUT = document.getElementById('search-input')
const SEARCH_RESULTS = document.getElementById('search-results')
const SEARCH_CLEAR = document.getElementById('search-clear')
let allProducts = []

// cargo los productos en el buscador
fetch('json/products.json')
    .then((response) => response.json())
    .then((products) => {
        allProducts = products
    })

// guardo las sugerencias que vienen en el HTML
const DEFAULT_SUGGESTIONS = SEARCH_RESULTS.innerHTML

// cada vez que se escribe una letra
const searchProducts = () => {
    // si hay texto se ve la X para borrar, si no se oculta
    if (SEARCH_INPUT.value !== '') {
        SEARCH_CLEAR.classList.add('active')
    } else {
        SEARCH_CLEAR.classList.remove('active')
    }
    const text = SEARCH_INPUT.value.toLowerCase()

    // buscador vacío: vuelven las sugerencias de siempre, en lista
    if (text === '') {
        SEARCH_RESULTS.innerHTML = DEFAULT_SUGGESTIONS
        SEARCH_RESULTS.classList.remove('search__list--grid')
        return
    }

    const results = allProducts.filter((product) => product.name.includes(text))

    let list = ''
    results.forEach((product) => {
        const image = product.images[0]
        list += `
            <li>
                <a href="pdp.html?id=${product.id}" class="search__item" title="View ${product.name}">
                    <picture>
                        <source srcset="${image.avif}" media="(max-width: 768px)" type="image/avif">
                        <source srcset="${image.webp}" type="image/webp">
                        <img src="${image.jpg}" alt="${image.alt}">
                    </picture>
                    <div class="search__info">
                        <span>${product.name}</span>
                        <span>€${product.price.toFixed(2)}</span>
                    </div>
                </a>
            </li>`
    })

    if (results.length === 0) {
        list = '<li>no products found</li>'
    }

    SEARCH_RESULTS.innerHTML = list
    SEARCH_RESULTS.classList.add('search__list--grid')
}

SEARCH_INPUT.addEventListener('input', searchProducts)

// vacío el buscador y vuelven las sugerencias de siempre
const clearSearch = () => {
    SEARCH_INPUT.value = ''
    SEARCH_RESULTS.innerHTML = DEFAULT_SUGGESTIONS
    SEARCH_RESULTS.classList.remove('search__list--grid')
    SEARCH_CLEAR.classList.remove('active')
    SEARCH_INPUT.focus()
}

SEARCH_CLEAR.addEventListener('click', clearSearch)
