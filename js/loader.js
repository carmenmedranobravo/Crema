// Pantalla de carga: se oculta cuando la página ha cargado del todo
// (imágenes incluidas), pero se deja un tiempo mínimo para que se vea la animación.
const loader = document.querySelector('.loader');

if (loader) {
    const TIEMPO_MINIMO = 1800; // ms
    const inicio = performance.now();

    const ocultarLoader = () => {
        const espera = Math.max(0, TIEMPO_MINIMO - (performance.now() - inicio));

        setTimeout(() => {
            loader.classList.add('loader--hidden');
            document.body.classList.remove('is-loading');

            // Cuando termina el fundido, se quita del HTML
            loader.addEventListener('transitionend', () => loader.remove(), { once: true });
        }, espera);
    };

    if (document.readyState === 'complete') {
        ocultarLoader();
    } else {
        window.addEventListener('load', ocultarLoader);
    }
}
