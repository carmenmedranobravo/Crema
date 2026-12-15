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
│   └── index.js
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

Bloques a complementar con JavaScript (están marcados con comentarios en el HTML):

- **Menú móvil** (todas las páginas): cambiar el popup que se abre con `:target` por uno que se abra con JavaScript (`id="trigger-menu"`).
- **Buscador** (todas las páginas): mostrar los resultados de búsqueda mientras se escribe.
- **Ficha de producto** (`pdp.html`): mostrar los datos del producto seleccionado y que "Add to cart" actualice el carrito.
- **Filtros** (`shop.html`): filtrar los productos por categoría.
- **Carrusel social** (`index.html`): flechas y barra de progreso que funcionen en todos los navegadores.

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
