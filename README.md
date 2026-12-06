# RM Store

Proyecto final de Desarrollo de Portales Web I de la Universidad Católica de Honduras (UNICAH), III período académico de 2026. El sitio presenta a RM Store, un comercio de Tegucigalpa, Honduras, y permite consultar productos y encargos personales por WhatsApp.

## Objetivos

- Presentar las líneas de productos, los canales de contacto y la identidad visual de RM Store.
- Aplicar HTML semántico y los estilos responsivos estudiados en clase.
- Mantener el proyecto en un repositorio que permita revisar e integrar las aportaciones del equipo.

## Tecnologías

HTML5 y CSS3 externo con Flexbox, variables CSS, pseudoclases, posicionamiento, transiciones y diseño mobile first. La cuadrícula de 12 columnas usa las clases `grid`, `row`, `col-*`, `col-m-*`, `col-l-*` y `col-xl-*`, con los puntos de quiebre de clase a 768, 1025 y 1328 px. Montserrat se carga desde Google Fonts. El menú y la validación se implementaron en JavaScript externo con eventos del DOM y variables de alcance local.

## Estructura

```text
RM-Store/
├── index.html
├── catalogo.html
├── encargos.html
├── nosotros.html
├── contacto.html
├── css/
│   ├── grid.css
│   └── styles.css
├── imgs/
│   ├── banners/
│   ├── branding/
│   ├── perfumes/
│   └── productos/
├── javascript/
│   ├── script.js
│   └── validator.js
├── .nojekyll
├── .gitignore
└── README.md
```

## Ejecución local

Abre la carpeta del proyecto en Visual Studio Code y ejecuta `index.html` con Live Server. También puedes iniciar el servidor desde una terminal en la carpeta del proyecto.

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Abre [RM Store en el servidor local](http://127.0.0.1:8765/). El sitio funciona sin un paso de compilación. Montserrat requiere conexión a Google Fonts y el sitio cuenta con una fuente alternativa.

## Publicación

El sitio se publica desde la raíz de la rama principal. [RM Store en GitHub Pages](https://ivanbaybay.github.io/RM-Store/)

## Funcionalidades

Las cinco páginas comparten el encabezado, la navegación y el pie. El menú desplegable móvil usa eventos de JavaScript y conserva un menú visible cuando el navegador deshabilita JavaScript. El catálogo muestra perfumes para hombres, mujeres y unisex con precios en lempiras y enlaces de consulta por WhatsApp. Las fichas de Sauvage Eau de Parfum y Stronger With You Intensely indican su disponibilidad por pedido. La página de Encargos USA incorpora el proceso aportado por el equipo. [Aporte de Encargos USA](https://github.com/IvanBayBay/RM-Store/pull/1)

El formulario verifica los campos requeridos y el correo opcional. Cuando los datos son válidos, el sitio muestra el texto y prepara un enlace para abrirlo como borrador en WhatsApp. La persona revisa y envía el mensaje desde WhatsApp.

Las cinco páginas se probaron en Google Chrome a 320, 390, 768, 1024, 1366 y 1920 px.

Los logotipos y las aplicaciones se extrajeron de los archivos de marca proporcionados por RM Store. Las fotos de los perfumes fueron compartidas por el equipo y se optimizaron en WebP. Los banners y las imágenes de camisetas, tenis, suplementos y vitaminas se identifican como ilustrativos.

## Pendiente de validar con RM Store

- Fotografías y detalles comerciales de camisetas, tenis, suplementos y vitaminas. Consultar la disponibilidad de los perfumes por WhatsApp.
- Enlaces oficiales de Instagram y Facebook.
- Disponibilidad, condiciones de pago y entrega de cada encargo al momento de cotizar.

## Colaboración

El propietario puede invitar a los integrantes desde la configuración de acceso del repositorio. Cada integrante trabaja en su propia rama y propone sus cambios mediante un pull request a `main`.
