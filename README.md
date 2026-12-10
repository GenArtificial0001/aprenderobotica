# Misión Controlador LED

Juego para celular que enseña, paso a paso, el proyecto **Controlador LED**: un ESP32 programado en MicroPython que sirve una página web (HTML, CSS y JavaScript) para elegir los colores de un LED RGB.

## Qué trae

- **Simulador en una protoboard**: el viaje del color desde el celular hasta el LED, paso a paso con el código actual. Con "Versión original, con mis errores" se ve dónde se cortaba antes y cómo se arregló cada error.
- **10 niveles** con el código actual: `boot.py`, `main.py` (pines y PWM, `convertir_color`, el ciclo, el servidor Microdot y `/update`, y **asyncio**: `ciclo()`, `main()` y `asyncio.run`), `index.html`, `style.css`, `script.js` y un último nivel con **el proceso completo**, del dedo al LED en 14 pasos. Cada paso muestra las líneas reales, una explicación fácil, la frase técnica para el parcial y, en algunos casos, un simulador para tocar (PWM, hexadecimal, el `%` del ciclo, las rutas del servidor y los turnos de asyncio).
- **Sí o sí para el parcial**: las 4 partes más importantes (`/update`, `ciclo()`, `main()` con `asyncio.run` y `mostrarConexion()`), cada una en 5 pasos: leer línea por línea, completar el código, ordenar las líneas, ¿qué pasa si...? y explicarlo en voz alta. Lo que se falla vuelve al final, y una parte queda **Dominada** solo si se hace sin errores. Cada parcial trae 4 preguntas fijas de estas partes.
- **Aprender de mis errores**: 8 rondas con el código original para encontrar la línea con el error y ver cómo se arregló.
- **Modo parcial**: 12 preguntas al azar con 25 segundos cada una, nota del 1 al 10.
- **Defensa oral**: lo que puede preguntar el profe y una respuesta modelo.

El progreso (estrellas y mejores notas) se guarda en el navegador del celular.

## Cómo jugarlo

Abrí la página de GitHub Pages del repositorio:

https://genartificial0001.github.io/aprenderobotica/

Es un solo archivo, `index.html`, sin instalación. También se puede abrir directamente en el navegador.

## Código que explica

Repositorio original: [Francogamez001/Controlador_Led](https://github.com/Francogamez001/Controlador_Led). Los niveles usan la versión actual y el modo de errores usa la original. En el juego, la contraseña del WiFi de `boot.py` aparece tapada con asteriscos.
