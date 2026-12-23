# Para Valen

Página de regalo de Navidad: un viaje a Ámsterdam para ver
*The Lord of the Rings: The Fellowship of the Ring in Concert* (AFAS Live, domingo 11 de abril de 2027).

HTML, CSS y JS sin dependencias ni build. Todo está en `docs/`.

## Verla en local

Abre `docs/index.html` en el navegador. Al tocar la puerta pide una palabra:
valen `mellon`, `amigo` y `amiga` (se cambian en `docs/script.js`).

## Cambiar los textos

- Carta, entrada, plan de días y firma: `docs/index.html`
- Fecha de la cuenta atrás: `docs/script.js`

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube este proyecto a la rama `main`.
2. En el repositorio: **Settings > Pages > Build and deployment**.
   Source: **Deploy from a branch**. Branch: `main`, carpeta `/docs`. Guarda.
3. En un par de minutos la página estará en
   `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

Con una cuenta gratuita de GitHub el repositorio tiene que ser público para
usar Pages. La página lleva `noindex`, así que no aparecerá en buscadores.
