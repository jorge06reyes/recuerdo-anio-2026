FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY imagenes/ /usr/share/nginx/html/imagenes/

EXPOSE 80
