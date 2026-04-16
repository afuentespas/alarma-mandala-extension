# Alarma Mandala Extension

Extensión web para Firefox desarrollada con p5.js a partir de un reloj creativo previo basado en un mandala visual. La aplicación transforma esa visualización del tiempo en una alarma configurable, combinando una representación gráfica abstracta con una funcionalidad práctica.

## Descripción

El proyecto consiste en una extensión para navegador que muestra un reloj mandálico en tiempo real y permite al usuario configurar una alarma introduciendo hora, minutos y segundos. Cuando llega el momento programado, la aplicación activa una señal visual y sonora para avisar al usuario.

## Funcionalidades principales

- Visualización del tiempo mediante un mándala animado.
- Configuración de alarma con horas, minutos y segundos.
- Activación y desactivación mediante interruptor.
- Aviso visual con anillos parpadeantes
- Aviso sonoro al activarse la alarma
- Conservación del estado mediante almacenamiento local

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript (librerías p5.js y p5.sound)
- Manifest V3

## Estructura del proyecto

- `manifest.json`: configuración principal de la extensión
- `index.html`: página principal de la aplicación
- `css/style.css`: fichero de estilos
- `fuentes/`: directorio con fuentes de texto
- `img/`: directorio de imagenes
- `js/sketch.js`: lógica principal de la aplicación
- `sonidos/`: directorio de los sonidos de la aplicación

## Cómo probar la extensión en Firefox

1. Descargar o clonar este repositorio.
2. Abrir Firefox.
3. Acceder a `about:debugging`.
4. Entrar en **This Firefox** o **Este Firefox**.
5. Pulsar en **Load Temporary Add-on** o **Cargar complemento temporal...**.
6. Seleccionar el archivo `manifest.json` del proyecto.
7. Pulsar en el el icono de extensiones de Firefox.
8. Seleccionar extensión y ejecutar.