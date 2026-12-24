# Recuerdo de año

Una pagina web romantica y responsiva para compartir recuerdos, momentos especiales y pequenos planes de una relacion.

## Caracteristicas

- Cuenta regresiva hasta el 1 de enero de 2027 a las 00:00 en Ciudad de Mexico (06:00 UTC). Antes de esa hora el contenido principal no se monta. El bloqueo depende del reloj del dispositivo y no protege el contenido frente a quien inspeccione los archivos.
- Portada con imagen principal y descripcion.
- Tarjetas con razones especiales.
- Razones aleatorias apiladas arriba del boton, sin bloquear clics: hasta 3 mensajes que entran desde abajo y empujan suavemente los anteriores. Cada uno empieza visible, sube 6rem y se desvanece durante 4.2 segundos segun su propio tiempo de vida, incluso si aparece solo. Se elimina del DOM al terminar el desvanecimiento; con movimiento reducido solo se desvanece, sin desplazarse.
- Linea de tiempo de recuerdos.
- Galeria de momentos favoritos.
- Vales interactivos que pueden marcarse como canjeados.
- Animaciones al deslizar y soporte para movimiento reducido.
- Diseno adaptable para dispositivos moviles y escritorio.
- Al retroceder, el modal de aventuras se cierra; fuera del modal, el primer retroceso avisa y el segundo sale de la pagina. Algunos navegadores pueden omitir la proteccion antes de la primera interaccion con la pagina; la navegacion final depende del navegador o de WhatsApp.

## Tecnologias

- HTML5 y CSS3
- JavaScript
- Vue.js 3
- Vuetify 3
- Material Design Icons
- Google Fonts
- Docker y Nginx

## Ejecutar localmente

Puedes abrir `index.html` directamente en el navegador. Para obtener una experiencia mas estable, utiliza un servidor local:

```powershell
python -m http.server 8080
```

Despues, visita `http://localhost:8080`.

## Ejecutar con Docker

Construye y levanta el sitio con Docker Compose:

```powershell
docker compose up --build
```

Abre `http://localhost:8500`.

Para detener el contenedor:

```powershell
docker compose down
```

## Personalizacion

El contenido principal se encuentra en [js/data.js](js/data.js). Desde ahi puedes modificar:

- Titulo y subtitulo de la portada.
- Razones y frases aleatorias.
- Momentos de la linea de tiempo.
- Momentos favoritos.
- Vales disponibles.
- Textos alternativos e informacion de las imagenes.

Las fotos se pueden reemplazar dentro de [imagenes/](imagenes/). Los estilos principales estan en [css/custom.css](css/custom.css).

Antes de subir el sitio a un dominio propio, actualiza las URLs abiertas de WhatsApp y las etiquetas Open Graph del `<head>` en [index.html](index.html).

## Estructura

```text
.
|-- index.html
|-- README.md
|-- Dockerfile
|-- compose.yaml
|-- css/
|   `-- custom.css
|-- imagenes/
`-- js/
    |-- app.js
    |-- countdown.js
    `-- data.js
```
