---
title: "Entender las cabeceras HTTP"
date: "2025-06-16"
category: "Seguridad web"
difficulty: "Inicial"
tags: ["HTTP", "Fundamentos"]
description: "Qué información acompaña a una petición HTTP y cómo la usan el navegador y el servidor."
status: "publicado"
example: true
---

## Introducción

Imagina que abres una página de una biblioteca ficticia. El navegador pide una página y el servidor devuelve contenido. Las cabeceras acompañan a esos mensajes y aportan información para interpretarlos.

## Qué son las cabeceras

Una cabecera tiene un nombre y un valor. En una petición, el navegador puede expresar su idioma preferido. En la respuesta, el servidor puede indicar si el contenido es una página HTML o una imagen. Esa distinción ayuda al navegador a mostrar el contenido de forma adecuada.

![Diagrama con dos flechas: el cliente envía una petición al servidor y el servidor devuelve una respuesta.](./peticion-y-respuesta.png)

## Ideas para recordar

- Las cabeceras forman parte de las peticiones y las respuestas.
- Cada cabecera aporta un dato concreto sobre el mensaje.
- Leer primero la dirección del mensaje ayuda a interpretar ese dato.

## Fuentes

- [Cabeceras HTTP en MDN](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Headers)
