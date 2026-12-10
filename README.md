# Misión Controlador LED

Juego para celular que enseña, paso a paso, el proyecto **Controlador LED**: un ESP32 programado en MicroPython que sirve una página web (HTML, CSS y JavaScript) para elegir los colores de un LED RGB.

## Qué trae

- **Simulador en una protoboard**: el viaje del color desde el celular hasta el LED. Con el modo "Probar el código del repo" se ve en qué parte se corta y cómo se arregla cada error.
- **8 niveles** que recorren los archivos en orden: `boot.py`, `main.py` (pines y PWM, `convertir_color`, el ciclo, el servidor Microdot), `page.html`, `style.css` y `scripts.js`. Cada paso muestra las líneas reales, una explicación fácil, la frase técnica para el parcial y, en algunos casos, un simulador para tocar (PWM, hexadecimal, el `%` del ciclo, las rutas del servidor).
- **Cazar bugs**: 9 rondas para encontrar la línea con el error y ver cómo se arregla.
- **Modo parcial**: 12 preguntas al azar con 25 segundos cada una, nota del 1 al 10.
- **Defensa oral**: lo que puede preguntar el profe y una respuesta modelo.

El progreso (estrellas y mejores notas) se guarda en el navegador del celular.

## Cómo jugarlo

Abrí la página de GitHub Pages del repositorio:

https://genartificial0001.github.io/aprenderobotica/

Es un solo archivo, `index.html`, sin instalación. También se puede abrir directamente en el navegador.

## Código que explica

Repositorio original: [Francogamez001/Controlador_Led](https://github.com/Francogamez001/Controlador_Led). En el juego, la contraseña del WiFi de `boot.py` aparece tapada con asteriscos.
