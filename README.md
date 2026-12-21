# Crema

Tienda online estática de tazas de cerámica hechas a mano, maquetada a partir del diseño de la PEC3.

Web publicada: https://crema-ruddy.vercel.app/
Repositorio GitHub: https://github.com/carmenmedranobravo/Crema.git
Enlace PEC2 y PEC3 Stitch: https://stitch.google.com/projects/1492147144327138460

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
- index.html -> Home: pantalla de carga, hero con vídeo, productos destacados, banners, CTA y carrusel.
- shop.html -> Catálogo con hero, filtros por categoría y rejilla de productos.
- pdp.html -> Ficha de producto: galería, valoración, precio, selector de cantidad, botón de compra y desplegables.
- about.html -> Hero, productos, banner, CTA con pestañas, materiales y banner.
- login.html -> Inicio de sesión con imagen y formulario.
- register.html -> Formulario de registro con el mismo formato que el login.
- user.html -> Paneles: pedidos, direcciones y datos de la cuenta.
- checkout.html -> Proceso de compra en 4 pasos (login, envío, pago y resumen) y la confirmación del pedido.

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
- **Social**: carrusel deslizable con flechas y barra de progreso controladas con JavaScript. Hay una variante en cuadrícula en about para los materiales.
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
- Tipografías: cambio las tipografías a DM Sans, Inter y Jost.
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
- Las tarjetas no tienen botón "Add to bag": la tarjeta enlaza al pdp del producto donde está el botón de compra.

**About**
- El contenido es más corto: nota de la marca, pestañas de categorías y materiales en cuadrícula, en lugar de los bloques largos del diseño.

**Footer**
- He reorganizado las columnas (Navigate, Social con enlaces reales, Official, Support) y he quitado la columna Region.

**Responsive**
- Cortes a 1024px (tablet) y 768px (móvil). En móvil se mantienen 2 productos por fila y el CTA de About pone la imagen al lado del texto.

## Bloques interactivos (PEC5 · JavaScript)

Los scripts se cargan con `defer`. `index.js`, `search.js` y `cart.js` van en todas las páginas y el resto solo donde se usan. Los productos están en `json/products.json`.

- **Menú móvil** (`index.js`): he cambiado el `:target` por JS. `#trigger-menu` añade la clase `active` al popup y `#close-menu` la quita.
- **Drawers** (`index.js`): los botones `.open-search` y `.open-cart` abren el buscador o el carrito. La X y el fondo los cierran.
- **Cuenta** (`index.js`): si hay sesión iniciada, Account lleva a `user.html` en vez de a `login.html`.
- **Buscador** (`search.js`): lo he separado de `index.js`. Carga los productos con `fetch` y los filtra por nombre mientras se escribe. Si está vacío vuelven las sugerencias.
- **Ficha de producto** (`pdp.js`): lee el `id` de la URL (`pdp.html?id=moo-mug`) y rellena la ficha con los datos del JSON. Tiene el selector de cantidad y los desplegables Details, Care y Shipping.
- **Carrito** (`cart.js`): se guarda en `localStorage`. "Add to cart" añade el producto, y en el drawer se puede sumar o quitar cantidad. El contador `Cart (0)` se actualiza en el header y en el menú móvil. Si el carrito está vacío, el botón Checkout se desactiva.
- **Filtros** (`shop.js`): Mugs, Cups y Shop all.
- **Pestañas** (`about.js`): al pulsar o pasar el ratón por una categoría cambia la foto y el texto.
- **Carrusel social** (`carrusel.js`): flechas y barra de progreso con JS, para que funcionen en todos los navegadores.
- **Login y registro** (`account.js`): simulación con `localStorage`. El registro guarda el usuario y el login comprueba email y contraseña.
- **Mi cuenta** (`user.js`): muestra el nombre, la dirección y los pedidos, deja cambiar los datos y tiene Log out. Sin sesión lleva al login.
- **Checkout** (`checkout.js`): cada paso guarda los datos y pasa al siguiente. Si hay sesión se salta el login. Envío gratis a partir de 50 €. Al confirmar se crea un número de pedido (#CR1056…) y se vacía el carrito.
- **Pantalla de carga** (`loader.js`): solo en la home, hasta que carga la página.

## Bloques pendientes de la PEC4 terminados
 
En la PEC4 estas secciones estaban maquetadas solo con HTML y CSS, sin funcionalidad. Ahora funcionan con JavaScript:
 
- **Carrusel social**: antes las flechas y la barra eran de CSS (`::scroll-button` y `scroll-timeline`) y no funcionaban en todos los navegadores. Ahora van con `carrusel.js`.
- **Pestañas de About**: antes cambiaban con `:has` en CSS. Ahora cambian con `about.js`.
- **Carrito**: antes los productos estaban escritos en el HTML. Ahora se añaden desde la ficha y se guardan en `localStorage`.
- **Buscador**: antes solo tenía las sugerencias fijas. Ahora busca entre los productos del JSON.
- **Menú móvil**: antes se abría con `:target`. Ahora va con `index.js`.
- **Desplegables de la ficha**: antes eran `<details>`. Ahora se abren y cierran con `pdp.js`.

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
    INDEX --> PDP[pdp.html?id= · Producto]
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

## Uso de IA
 
He usado Claude en la parte de JavaScript. En el código he dejado comentarios ("con Claude") en las partes en las que me ha ayudado:
 
- `loader.js`: hecho entero con Claude.
- `about.js:` que 'sets & gifts' del buscador abra directamente la pestaña de regalos.
- `pdp.js`: el formato del precio con €, el bucle de las estrellas de valoración y ocultar la ficha con `.pdp--loading` hasta que se rellena.
- `carrusel.js`: el cálculo de lo que se mueve con cada flecha y que la barra vaya del 25 % al 100 %.
- `cart.js`: unificar el contador del carrito del header y del menú móvil.
- `checkout.js`: mostrar en el resumen el nombre de la tarjeta con sus 4 últimos números.

También me ha ayudado a estructurar el localStorage, y a redactar los datos de los productos.


## Tecnologías
 
- HTML5 y CSS3
- JavaScript (DOM, eventos, `fetch`, `URLSearchParams`, timers)
- JSON para los datos de los productos (`json/products.json`)
- `localStorage` para el carrito, el usuario, la sesión y los pedidos
- Imágenes en `avif`, `webp` y `jpg` con `<picture>`.
- Meta etiquetas Open Graph y Twitter en todas las páginas, y favicon SVG.
- Despliegue en Vercel desde GitHub