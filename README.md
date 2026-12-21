# Crema

Tienda online estática de tazas de cerámica hechas a mano, maquetada a partir del diseño de la PEC3.

Web publicada: https://crema-ruddy.vercel.app/
Repositorio GitHub: https://github.com/carmenmedranobravo/Crema.git
Enlace PEC2 y PEC3 Stich: https://stitch.google.com/projects/1492147144327138460

## Estructura del proyecto

```
crema/
├── index.html
├── shop.html
├── pdp.html
├── about.html
├── login.html
├── register.html
├── user.html
├── checkout.html
├── css/
│   └── index.css
├── js/
│   ├── about.js
│   ├── account.js
│   ├── carrusel.js
│   ├── cart.js
│   ├── checkout.js
│   ├── index.js
│   ├── loader.js
│   ├── pdp.js
│   ├── search.js
│   ├── shop.js
│   └── user.js
├── json/
│   └── products.json
└── media/  
```

## Páginas maquetadas
- index.html -> Home: hero con vídeo, productos destacados, banners, CTA y carrusel.
- shop.html -> Catálogo con hero, filtros por categoría y rejilla de productos.
- pdp.html -> Ficha de producto: galería, valoración, precio, selector de cantidad, botón de compra y desplegables.
- about.html -> Hero, productos, banner, CTA con pestañas, materiales y banner.
- login.html -> Inicio de sesión con imagen y formulario.
- register.html -> Formulario de registro con el mismo formato que el login.
- user.html -> Paneles: pedidos, direcciones y datos de la cuenta.
- checkout.html -> Proceso de compra en 4 pasos: login, envío, pago, resumen y confirmación del pedido.

## Componentes creados

Metodología **BEM**. Los colores, tamaños, radios y tipografías están en custom properties del `:root`.

- **Header**: En la home empieza transparente sobre el vídeo y se vuelve sólido al hacer scroll. En el resto de páginas es sólido desde el principio.
- **Logo**: el SVG se usa como máscara con color granate y una textura granulada.
- **Menú móvil**: menú a pantalla completa.
- **Drawer**: panel lateral reutilizado para el buscador y el carrito.
- **Botones**: diferentes botones para cada sección.
- **Hero**: con vídeo o imagen, filtro de líneas VHS y versión baja con el texto centrado.
- **Tarjeta de producto**: segunda foto al pasar el ratón y una tarjeta extra que solo aparece con 2 columnas para completar la última fila.
- **Filtros**: categorías.
- **Banner**: imagen de fondo con texto centrado o arriba a la izquierda.
- **CTA**: bloque imagen + texto con variantes.
- **Social**: carrusel con scroll-snap, barra de progreso ligada al scroll y flechas. Hay una variante en about para los materiales
- **Note**: bloque de cita de la marca.
- **Paneles de usuario y checkout**: se muestran con `:target`.
- **Formularios**: los labels están ocultos y se muestran los placeholders.
- **Desplegables**: con iconos +/×.
- **Footer**: logo, newsletter y cuatro columnas de enlaces (Navigate, Social, Official, Support).

## Cambios respecto al diseño (PEC3)

**Estructura y páginas**
- He quitado la página **Futures** y he añadido Shop, Register, User y Checkout para completar el carrito.
- El login del carrito es un paso más dentro de Checkout.
- He quitado los breadcrumbs ("Atelier / …") para limpiar la cabecera.

**Identidad visual**
- Tipografías: cambio las tipografias a DM Sans, Inter y Jost.
- Logo: de texto "crema." a un logo SVG granate con textura granulada.
- Paleta más cálida: fondo crema #F6F2EC, gris #67645E y granate #6B2A2A.
- Iconos de Remix Icon

**Header y navegación**
- En el diseño, el nav está centrado y la cuenta y el Search es un icono. En la web, Shop y About van a la izquierda, el logo al centro y Search, Account y Cart a la derecha.

**Home**
- Hero con **vídeo** en vez de imagen, con texto blanco sobre el vídeo en lugar de degradado.
- Las "categorías" y los "featured" del diseño se convierten en rejillas de producto con nombre grande, valoración y segunda foto al hacer hover.
- He añadido un **carrusel social** ("you + crema").

**Shop y producto**
- Las tarjetas no tienen botón "Add to bag":  la tarjeta enlaza al pdp del producto donde está el botón de compra.

**About**
- El contenido es más corto: nota de la marca, pestañas de categorías y materiales en cuadrícula, en lugar de los bloques largos del diseño.

**Footer**
- He reorganizado las columnas (Navigate, Social con enlaces reales, Official, Support) y he quitado la columna Region.

**Responsive**
- Cortes a 1024px (tablet) y 768px (móvil). En móvil se mantienen 2 productos por fila y el CTA de About pone la imagen al lado del texto.

## Bloques interactivos (PEC5 · JavaScript)

Cada página carga sus scripts con `defer`. `index.js`, `search.js` y `cart.js` van en todas las páginas, y el resto solo en la página que los necesita. Los productos están en `json/products.json` (16 productos, cada uno con su `id`, nombre, precio, valoración, textos e imágenes en `avif`, `webp` y `jpg`).

- **Menú móvil** (`index.js`, todas las páginas): ya no se abre con `:target`. El botón `#trigger-menu` añade la clase `active` a `#popup-menu` y `#close-menu` la quita.
- **Drawers de buscador y carrito** (`index.js`): los botones `.open-search` y `.open-cart` abren su panel (y cierran el menú si estaba abierto). La X y el fondo oscuro (`.close-drawer`) cierran los dos.
- **Buscador** (`search.js`, separado de `index.js` para que cada archivo haga una sola cosa): carga los productos con `fetch` desde `json/products.json` y, mientras se escribe, filtra por nombre y muestra los resultados con foto y precio, enlazando a su ficha. Si no hay resultados sale "no products found". Con el buscador vacío vuelven las sugerencias del HTML, y la X lo borra.
- **Enlace de cuenta** (`index.js`): si hay sesión iniciada, "Account" lleva a `user.html` en vez de a `login.html`.
- **Ficha de producto dinámica** (`pdp.js`): lee el `id` de la URL con `URLSearchParams` (`pdp.html?id=moo-mug`), busca ese producto en el JSON con `fetch` y rellena nombre, precio, estrellas, descripción, galería y desplegables. Si no hay `id`, enseña el moo mug. La ficha está oculta con `.pdp--loading` hasta que se rellena. También tiene el selector de cantidad (− 1 +, nunca menos de 1) y los desplegables Details, Care y Shipping con `classList.toggle('active')`.
- **Carrito** (`cart.js`): se guarda en `localStorage` como un array de productos. "Add to cart" de la ficha añade el producto con la cantidad elegida (si ya estaba, solo suma la cantidad). El drawer pinta los productos, el número de artículos y el subtotal, y tiene botones +/− (a 0 el producto se quita). El contador `Cart (0)` del header y del menú móvil se actualiza a la vez.
- **Filtros** (`shop.js`): al pulsar un filtro se marca como activo y solo se ven las tarjetas cuyo nombre lleva "mug" o "cup". "Shop all" las enseña todas.
- **Pestañas** (`about.js`): al pulsar o pasar el ratón por una categoría se ve su foto y su texto. "sets & gifts" del buscador abre directamente su pestaña con `about.html#gifts`.
- **Carrusel social** (`carrusel.js`): las flechas mueven el carrusel una foto con `scrollBy`, la barra de progreso crece del 25 % al 100 % según lo que se ha deslizado, y las flechas se desactivan al principio y al final. Se actualiza al deslizar y al cambiar el tamaño de la ventana. El deslizamiento con el dedo o el trackpad sigue usando el `scroll-snap` del CSS.
- **Login y registro** (`account.js`): es una simulación con `localStorage`, no hay servidor. El registro guarda los datos del usuario y lleva al login. El login comprueba que el email y la contraseña coinciden con los guardados; si no, muestra "Email or password is incorrect.".
- **Mi cuenta** (`user.js`): sin sesión redirige a `login.html`. Saluda al usuario por su nombre, muestra su dirección y sus pedidos, permite cambiar sus datos (si cambia el email, los pedidos pasan al nuevo) y "Log out" cierra la sesión.
- **Checkout** (`checkout.js`): los formularios de cada paso guardan los datos del pedido en `localStorage` y pasan al siguiente paso cambiando el `#` de la URL. Si ya hay sesión, se salta el paso de login y se rellenan los datos de la cuenta. El resumen muestra los productos, la dirección y la tarjeta (solo los 4 últimos números). El envío es gratis a partir de 50 €; si no, cuesta 4,95 €. Al confirmar se crea un número de pedido (#CR1056, #CR1057…), se guarda el pedido en la cuenta si hay sesión (como invitado no) y se vacía el carrito. Sin productos no se puede hacer el pedido.
- **Pantalla de carga** (`loader.js`, solo `index.html`): se ve como mínimo 1,8 segundos y desaparece cuando la página ha terminado de cargar. Después se quita del HTML. Si el JavaScript está desactivado, no aparece.
## Mapa de páginas y navegación

```mermaid
flowchart TD
    H[Header / menú móvil] --> INDEX[index.html · Home]
    H --> SHOP[shop.html · Shop]
    H --> ABOUT[about.html · About]
    H --> LOGIN[login.html · Login]
    H --> CART[[Carrito · drawer]]
    H --> SEARCH[[Buscador · drawer]]

    INDEX --> SHOP
    INDEX --> PDP[pdp.html · Producto]
    SHOP --> PDP
    ABOUT --> PDP
    ABOUT --> SHOP
    SEARCH --> PDP
    SEARCH --> SHOP

    PDP -->|Add to cart| CART
    CART -->|Checkout| CO

    LOGIN -->|Sign up| REG[register.html · Registro]
    REG -->|Sign in| LOGIN
    LOGIN -->|Sign in| USER[user.html · Mi cuenta]
    USER -->|Log out| INDEX

    subgraph CO[checkout.html]
        C1[1. login] --> C2[2. shipping] --> C3[3. payment] --> C4[4. review] --> C5[confirmed]
    end
    C5 -->|See my orders| USER
```

## Tecnologías

- HTML5 y CSS3
- Imágenes en `avif`, `webp` y `jpg` con `<picture>`.
- Meta etiquetas Open Graph y Twitter en todas las páginas, y favicon SVG.
- Despliegue en Vercel desde GitHub.
