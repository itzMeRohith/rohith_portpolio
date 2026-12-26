FROM nginx:stable-alpine

COPY index.html styles.css script.js Rohith_K_Resume.pdf /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
